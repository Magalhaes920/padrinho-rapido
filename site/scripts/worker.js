// Script do Worker padrinho-rapido.
// /fotos/*  -> fotos do R2 (binding FOTOS)
// /api/*    -> apadrinhamentos simulados na base de dados D1 (binding DB)
//              Semana 7: limite de pedidos por IP (bindings LIMITE_API e LIMITE_ESCRITA),
//              Turnstile em todos os POST (secret TURNSTILE_SECRET) e regra contra testes de cartões
//              (tabela tentativas, IP guardado só como hash com o secret IP_SAL).
//              Aviso por e-mail a cada apadrinhamento novo (binding AVISO, Cloudflare Email Service),
//              enviado depois de gravar: um erro no envio não impede o apadrinhamento.
//              Histórico sem conta: o browser guarda os recibos; com e-mail opcional, o padrinho recebe uma ligação
//              privada (/#/historico/<chave>). O e-mail não é guardado: a chave é um HMAC do e-mail com o secret
//              HIST_SAL e na D1 fica só o hash da chave (coluna padrinho). Envio pelo binding HISTORICO.
// resto     -> ficheiros estáticos (binding ASSETS)
const JSON_H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: JSON_H }); }
function erro(msg, status) { return json({ erro: msg }, status); }

// Animais e abrigos válidos, lidos dos ficheiros estáticos do próprio site.
let REF = null;
async function referencia(env, req) {
  if (REF) return REF;
  const base = new URL(req.url).origin;
  const ler = (p) => env.ASSETS.fetch(new Request(base + p)).then((r) => r.json());
  const [animais, abrigos] = await Promise.all([ler('/data/animais.json'), ler('/data/abrigos.json')]);
  // Só os abrigos aprovados à mão ("aprovado": true) contam (semana 7).
  const aprovados = new Set(abrigos.filter((s) => s.aprovado === true).map((s) => s.id));
  REF = {
    animais: new Map(animais.filter((a) => aprovados.has(a.shelter)).map((a) => [a.id, { abrigo: a.shelter, nome: a.form.Name }])),
    abrigos: aprovados,
  };
  return REF;
}

function novoId() {
  const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = crypto.getRandomValues(new Uint8Array(8));
  return 'PR-' + Array.from(b, (x) => c[x % 32]).join('');
}
function limpa(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, n); }

// Animal da lista do site, ou juntado por um abrigo no painel (só existe no browser de quem o juntou).
function identifica(ref, id, abrigoId, nome) {
  id = limpa(id, 20);
  if (ref.animais.has(id)) return { id, abrigo: ref.animais.get(id).abrigo, nome: ref.animais.get(id).nome };
  if (/^n[a-z0-9]{4,12}$/.test(id)) {
    abrigoId = limpa(abrigoId, 40); nome = limpa(nome, 30);
    if (ref.abrigos.has(abrigoId) && nome) return { id, abrigo: abrigoId, nome };
  }
  return null;
}

// ---------- Protecção contra bots e abuso (semana 7) ----------
function ipDe(req) { return req.headers.get('cf-connecting-ip') || '0.0.0.0'; }
async function hashIp(env, ip) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode((env.IP_SAL || '') + '|' + ip));
  return Array.from(new Uint8Array(b).slice(0, 16), (x) => x.toString(16).padStart(2, '0')).join('');
}
function travado(msg) {
  return new Response(JSON.stringify({ erro: msg }), { status: 429, headers: { ...JSON_H, 'retry-after': '60' } });
}
// Verifica o token do Turnstile na Cloudflare. A acção tem de ser a do formulário certo.
async function turnstileOk(req, env, accao) {
  const token = req.headers.get('cf-turnstile-response') || '';
  if (!token || token.length > 2048) return 'Falta a verificação anti-robô.';
  if (!env.TURNSTILE_SECRET) return 'Verificação anti-robô indisponível.';
  const f = new FormData();
  f.append('secret', env.TURNSTILE_SECRET); f.append('response', token); f.append('remoteip', ipDe(req));
  f.append('idempotency_key', crypto.randomUUID());
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: f });
  const d = await r.json().catch(() => ({}));
  if (!d.success) return 'A verificação anti-robô falhou. Recarrega a página e tenta outra vez.';
  if (d.action !== accao || d.hostname !== new URL(req.url).hostname) return 'A verificação anti-robô não corresponde a este formulário.';
  return null;
}
// Regra contra testes de cartões: no máximo 5 apadrinhamentos por IP em 10 minutos,
// e no máximo 3 tentativas pequenas (abaixo de $3 ou com valor inválido) por IP numa hora.
const MAX_10MIN = 5, MAX_PEQUENAS_HORA = 3, PEQUENO = 3;
async function tentativaOk(env, req, valor) {
  const ip = await hashIp(env, ipDe(req));
  const agora = Date.now();
  const desde10 = new Date(agora - 10 * 60e3).toISOString(), desde60 = new Date(agora - 60 * 60e3).toISOString();
  const c = await env.DB.prepare('SELECT SUM(criado_em >= ?) AS n10, SUM(valor < ?) AS pequenas FROM tentativas WHERE ip_hash = ? AND criado_em >= ?')
    .bind(desde10, PEQUENO, ip, desde60).first();
  const pequeno = !(Number.isInteger(valor) && valor >= PEQUENO);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO tentativas (ip_hash, valor, criado_em) VALUES (?, ?, ?)').bind(ip, Number.isInteger(valor) ? valor : 0, new Date(agora).toISOString()),
    env.DB.prepare('DELETE FROM tentativas WHERE criado_em < ?').bind(new Date(agora - 24 * 3600e3).toISOString()),
  ]);
  if ((c.n10 || 0) >= MAX_10MIN) return 'Demasiados apadrinhamentos seguidos a partir desta ligação. Tenta daqui a 10 minutos.';
  if (pequeno && (c.pequenas || 0) >= MAX_PEQUENAS_HORA) return 'Muitas tentativas pequenas seguidas: bloqueado por segurança durante uma hora.';
  return null;
}

const FICHEIROS = ['index.html', 'widget.html', 'favicon.svg', 'model.js', 'README.md', 'LICENSE.txt', 'CREDITOS-FOTOS.md',
  'css/styles.css', 'data/animais.json', 'data/abrigos.json', 'js/app.js', 'js/core.js', 'js/widget.js', 'js/demo-model.js'];

// ---------- Histórico privado por e-mail ----------
const MAX_EMAIL_DIA = 3, MAX_EMAILS_TOTAL_DIA = 100;
function emailValido(e) { return typeof e === 'string' && e.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(e); }
function b64url(buf) { return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
async function hmac(env, texto) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.HIST_SAL), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', k, new TextEncoder().encode(texto));
}
// A chave da ligação só vai no e-mail. Na D1 fica o SHA-256 da chave.
async function chaveDe(env, email) { return b64url(await hmac(env, 'historico|' + email)); }
async function hashChave(chave) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chave));
  return Array.from(new Uint8Array(b).slice(0, 16), (x) => x.toString(16).padStart(2, '0')).join('');
}
// No máximo 3 e-mails por endereço e 100 no total em 24 horas (contra quem escreve o e-mail de outra pessoa).
async function podeEnviar(env, email) {
  const eh = Array.from(new Uint8Array(await hmac(env, 'limite|' + email)).slice(0, 16), (x) => x.toString(16).padStart(2, '0')).join('');
  const agora = Date.now(), desde = new Date(agora - 24 * 3600e3).toISOString();
  const c = await env.DB.prepare('SELECT SUM(email_hash = ?) AS meu, COUNT(*) AS total FROM envios_email WHERE criado_em >= ?').bind(eh, desde).first();
  if ((c.meu || 0) >= MAX_EMAIL_DIA || (c.total || 0) >= MAX_EMAILS_TOTAL_DIA) return false;
  await env.DB.batch([
    env.DB.prepare('INSERT INTO envios_email (email_hash, criado_em) VALUES (?, ?)').bind(eh, new Date(agora).toISOString()),
    env.DB.prepare('DELETE FROM envios_email WHERE criado_em < ?').bind(desde),
  ]);
  return true;
}
const TXT_HIST = {
  pt: (r, url) => ({
    subject: 'O teu histórico no Padrinho Rápido',
    text: ['Obrigado por apadrinhares ' + r.animalNome + ' ($' + r.amount + ' por mês). Recibo: ' + r.id + '.', '',
      'Esta é a tua ligação privada para veres todos os teus apadrinhamentos, em qualquer telemóvel ou computador:', url, '',
      'Não partilhes esta ligação: quem a tiver vê o teu histórico. Recebes sempre a mesma ligação quando usares este e-mail.',
      'Não guardamos o teu endereço de e-mail.', '',
      'Pagamento simulado: este é um protótipo de demonstração e nenhum dinheiro foi cobrado.',
      'Se não foste tu, ignora esta mensagem.'].join('\n'),
  }),
  en: (r, url) => ({
    subject: 'Your Padrinho Rápido history',
    text: ['Thank you for sponsoring ' + r.animalNome + ' ($' + r.amount + ' a month). Receipt: ' + r.id + '.', '',
      'This is your private link to see all your sponsorships, on any phone or computer:', url, '',
      'Do not share this link: anyone who has it can see your history. You always get the same link when you use this email.',
      'We do not store your email address.', '',
      'Simulated payment: this is a demo prototype and no money was charged.',
      'If this was not you, ignore this message.'].join('\n'),
  }),
};
// Devolve 'enviado', 'nao_verificado' (plano grátis da Cloudflare só envia para endereços verificados), 'limite' ou 'erro'.
async function enviaHistorico(env, req, reg, email, chave, lang) {
  if (!env.HISTORICO) return 'erro';
  if (!(await podeEnviar(env, email))) return 'limite';
  const m = (TXT_HIST[lang] || TXT_HIST.pt)(reg, new URL(req.url).origin + '/#/historico/' + chave);
  try {
    await env.HISTORICO.send({ from: { email: 'avisos@avisos.magalhaesraul.online', name: 'Padrinho Rápido' }, to: email, subject: m.subject, text: m.text });
    return 'enviado';
  } catch (e) {
    console.error('e-mail do histórico falhou', e && e.code, e && e.message);
    return e && (e.code === 'E_RECIPIENT_PLAN_RESTRICTED' || /verified destination/i.test(e.message || '')) ? 'nao_verificado' : 'erro';
  }
}

const COLUNAS = 'id, animal_id AS animalId, abrigo_id AS abrigoId, animal_nome AS animalNome, valor AS amount, nome AS name, criado_em AS at, movido_de AS movedFrom, movido_em AS movedAt';

// Aviso por e-mail ao abrigo (na demo, um endereço do autor a fazer de abrigo). O destino fica fixo no binding.
async function enviaAviso(env, req, reg) {
  if (!env.AVISO) return;
  const base = new URL(req.url).origin;
  let abrigo = reg.abrigoId;
  try {
    const lista = await env.ASSETS.fetch(new Request(base + '/data/abrigos.json')).then((r) => r.json());
    const s = lista.find((x) => x.id === reg.abrigoId);
    if (s) abrigo = s.name + ' (' + s.city + ')';
  } catch (e) { /* fica o id */ }
  const data = new Date(reg.at).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const linhas = [
    'Novo apadrinhamento no Padrinho Rápido.', '',
    'Animal: ' + reg.animalNome, 'Abrigo: ' + abrigo, 'Valor: $' + reg.amount + ' por mês',
    'Nome no recibo: ' + (reg.name || '(anónimo)'), 'Recibo: ' + reg.id, 'Data: ' + data, '',
    'Pagamento simulado: este é um protótipo de demonstração e nenhum dinheiro foi cobrado.',
    'Recibo: ' + base + '/#/recibo/' + reg.id,
  ].join('\n');
  await env.AVISO.send({
    from: { email: 'avisos@avisos.magalhaesraul.online', name: 'Padrinho Rápido' },
    to: env.AVISO_PARA,
    subject: 'Novo apadrinhamento: ' + reg.animalNome + ' ($' + reg.amount + '/mês) ' + reg.id,
    text: linhas,
  });
}

async function api(req, env, path, ctx) {
  if (path === '/api/apadrinhamentos') {
    if (req.method === 'GET') {
      const [itens, porAbrigo, porAnimal, adoptados] = await env.DB.batch([
        env.DB.prepare(`SELECT ${COLUNAS} FROM apadrinhamentos ORDER BY criado_em DESC LIMIT 500`),
        env.DB.prepare('SELECT abrigo_id AS id, COUNT(*) AS n, SUM(valor) AS total FROM apadrinhamentos GROUP BY abrigo_id'),
        env.DB.prepare('SELECT animal_id AS id, COUNT(*) AS n FROM apadrinhamentos GROUP BY animal_id'),
        env.DB.prepare('SELECT animal_id AS id FROM adopcoes'),
      ]);
      return json({
        itens: itens.results,
        porAbrigo: Object.fromEntries(porAbrigo.results.map((r) => [r.id, { n: r.n, total: r.total }])),
        porAnimal: Object.fromEntries(porAnimal.results.map((r) => [r.id, r.n])),
        adoptados: adoptados.results.map((r) => r.id),
      });
    }
    if (req.method === 'POST') {
      if (!(req.headers.get('content-type') || '').includes('application/json')) return erro('Formato inválido.', 415);
      const texto = await req.text();
      if (texto.length > 2000) return erro('Pedido grande demais.', 413);
      let d; try { d = JSON.parse(texto); } catch (e) { return erro('JSON inválido.', 400); }
      const ref = await referencia(env, req);
      const animalId = limpa(d.animalId, 20);
      const regra = await tentativaOk(env, req, Number(d.amount));
      if (regra) return travado(regra);
      if (await env.DB.prepare('SELECT 1 FROM adopcoes WHERE animal_id = ?').bind(animalId).first()) return erro('Este animal já foi adoptado.', 409);
      const valor = Number(d.amount);
      if (!Number.isInteger(valor) || valor < 1 || valor > 500) return erro('O valor tem de ser um número inteiro entre 1 e 500.', 400);
      let abrigoId, animalNome;
      if (ref.animais.has(animalId)) {
        abrigoId = ref.animais.get(animalId).abrigo;
        animalNome = ref.animais.get(animalId).nome;
      } else if (/^n[a-z0-9]{4,12}$/.test(animalId)) {
        // Animal juntado por um abrigo no painel (fica no browser de quem o juntou).
        abrigoId = limpa(d.abrigoId, 40);
        animalNome = limpa(d.animalNome, 30);
        if (!ref.abrigos.has(abrigoId) || !animalNome) return erro('Abrigo ou nome do animal inválido.', 400);
      } else {
        return erro('Animal desconhecido.', 400);
      }
      // E-mail opcional para a ligação privada do histórico. Não é guardado.
      const email = String(d.email == null ? '' : d.email).trim().toLowerCase();
      if (email && !emailValido(email)) return erro('O e-mail não parece válido.', 400);
      const chave = email && env.HIST_SAL ? await chaveDe(env, email) : '';
      const reg = { id: novoId(), animalId, abrigoId, animalNome, amount: valor, name: limpa(d.name, 40), at: new Date().toISOString() };
      await env.DB.prepare('INSERT INTO apadrinhamentos (id, animal_id, abrigo_id, animal_nome, valor, nome, criado_em, padrinho) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(reg.id, reg.animalId, reg.abrigoId, reg.animalNome, reg.amount, reg.name, reg.at, chave ? await hashChave(chave) : null).run();
      const envio = enviaAviso(env, req, reg).catch((e) => console.error('aviso por e-mail falhou', e && e.message));
      if (ctx) ctx.waitUntil(envio);
      const res = { ...reg };
      if (email) res.email = chave ? await enviaHistorico(env, req, reg, email, chave, d.lang === 'en' ? 'en' : 'pt') : 'erro';
      return json(res, 201);
    }
    return erro('Método não permitido.', 405);
  }
  if (path === '/api/adopcoes') {
    // Adopção simulada: o animal sai da lista e os apadrinhamentos passam para o animal com mais risco
    // do mesmo abrigo (escolhido no browser, onde corre o modelo). O aviso ao padrinho é só no site.
    if (req.method !== 'POST') return erro('Método não permitido.', 405);
    if (!(req.headers.get('content-type') || '').includes('application/json')) return erro('Formato inválido.', 415);
    const texto = await req.text();
    if (texto.length > 2000) return erro('Pedido grande demais.', 413);
    let d; try { d = JSON.parse(texto); } catch (e) { return erro('JSON inválido.', 400); }
    const ref = await referencia(env, req);
    const animal = identifica(ref, d.animalId, d.abrigoId, d.animalNome);
    if (!animal) return erro('Animal desconhecido.', 400);
    const ja = await env.DB.prepare('SELECT animal_id FROM adopcoes WHERE animal_id IN (?, ?)').bind(animal.id, limpa(d.destinoId, 20) || '-').all();
    if (ja.results.some((r) => r.animal_id === animal.id)) return erro('Este animal já foi adoptado.', 409);
    const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM apadrinhamentos WHERE animal_id = ?').bind(animal.id).first()).n;
    let destino = null;
    if (d.destinoId) {
      destino = identifica(ref, d.destinoId, d.abrigoId, d.destinoNome);
      if (!destino || destino.abrigo !== animal.abrigo || destino.id === animal.id || ja.results.length) return erro('Animal de destino inválido.', 400);
    } else if (n > 0) {
      return erro('Não há outro animal neste abrigo para receber os apadrinhamentos.', 409);
    }
    const agora = new Date().toISOString();
    const passos = [env.DB.prepare('INSERT INTO adopcoes (animal_id, abrigo_id, animal_nome, criado_em) VALUES (?, ?, ?, ?)').bind(animal.id, animal.abrigo, animal.nome, agora)];
    if (destino && n > 0) passos.push(env.DB.prepare('UPDATE apadrinhamentos SET animal_id = ?, animal_nome = ?, movido_de = ?, movido_em = ? WHERE animal_id = ?')
      .bind(destino.id, destino.nome, animal.nome, agora, animal.id));
    await env.DB.batch(passos);
    return json({ adoptado: animal.id, movidos: n, destino: destino && { id: destino.id, nome: destino.nome } }, 201);
  }
  // Histórico privado: a chave vem num cabeçalho (não fica no endereço nem nos registos de acesso).
  if (path === '/api/historico' && req.method === 'GET') {
    const chave = req.headers.get('x-chave') || '';
    if (!/^[A-Za-z0-9_-]{43}$/.test(chave)) return erro('Ligação inválida.', 400);
    const r = await env.DB.prepare(`SELECT ${COLUNAS} FROM apadrinhamentos WHERE padrinho = ? ORDER BY criado_em DESC LIMIT 200`).bind(await hashChave(chave)).all();
    return json({ itens: r.results });
  }
  // Vários recibos de uma vez (histórico guardado no browser). No máximo 100 números.
  if (path === '/api/recibos' && req.method === 'GET') {
    const ids = (new URL(req.url).searchParams.get('ids') || '').split(',').filter((x) => /^PR-[A-Z0-9]{6,8}$/.test(x)).slice(0, 100);
    if (!ids.length) return json({ itens: [] });
    const r = await env.DB.prepare(`SELECT ${COLUNAS} FROM apadrinhamentos WHERE id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all();
    return json({ itens: r.results });
  }
  const m = path.match(/^\/api\/apadrinhamentos\/(PR-[A-Z0-9]{6,8})$/);
  if (m && req.method === 'GET') {
    const r = await env.DB.prepare(`SELECT ${COLUNAS} FROM apadrinhamentos WHERE id = ?`).bind(m[1]).first();
    return r ? json(r) : erro('Recibo não encontrado.', 404);
  }
  return erro('Não encontrado.', 404);
}

export default { async fetch(req, env, ctx) {
  const u = new URL(req.url);
  if (u.pathname.startsWith('/api/')) {
    try {
      // Limite por IP: 60 pedidos por minuto à API, e 10 por minuto para quem grava (POST).
      const ip = ipDe(req);
      if (env.LIMITE_API && !(await env.LIMITE_API.limit({ key: ip })).success) return travado('Demasiados pedidos. Espera um minuto.');
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        if (env.LIMITE_ESCRITA && !(await env.LIMITE_ESCRITA.limit({ key: ip })).success) return travado('Demasiados pedidos. Espera um minuto.');
        const accao = u.pathname === '/api/apadrinhamentos' ? 'apadrinhar' : u.pathname === '/api/adopcoes' ? 'adoptar' : null;
        if (accao) {
          const falha = await turnstileOk(req, env, accao);
          if (falha) return erro(falha, 403);
        }
      }
      return await api(req, env, u.pathname, ctx);
    }
    catch (e) { console.error(e); return erro('Erro no servidor.', 500); }
  }
  if (u.pathname.startsWith('/fotos/')) {
    const key = u.pathname.slice(1);
    if (!/^fotos\/a\d\d(-p)?\.webp$/.test(key)) return new Response('Not found', { status: 404 });
    const o = await env.FOTOS.get(key);
    if (!o) return new Response('Not found', { status: 404 });
    const h = new Headers(); o.writeHttpMetadata(h); h.set('etag', o.httpEtag);
    h.set('content-type', 'image/webp');
    h.set('cache-control', 'public, max-age=31536000, immutable');
    return new Response(o.body, { headers: h });
  }
  return env.ASSETS.fetch(req);
},
// Cópia de segurança semanal (cron) dos ficheiros publicados, model.js incluído, para o R2 (pasta fonte/).
// A pasta fonte/ não é servida ao público: /fotos/ só deixa passar as fotos dos animais.
async scheduled(evento, env) {
  for (const f of FICHEIROS) {
    const r = await env.ASSETS.fetch(new Request('https://padrinho-rapido.local/' + f));
    if (r.ok) await env.FOTOS.put('fonte/' + f, await r.arrayBuffer(), { httpMetadata: { contentType: r.headers.get('content-type') || 'application/octet-stream' } });
  }
} };
