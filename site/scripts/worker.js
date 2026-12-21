// Script do Worker padrinho-rapido.
// /fotos/*  -> fotos do R2 (binding FOTOS)
// /api/*    -> apadrinhamentos simulados na base de dados D1 (binding DB)
//              Semana 7: limite de pedidos por IP (bindings LIMITE_API e LIMITE_ESCRITA),
//              Turnstile em todos os POST (secret TURNSTILE_SECRET) e regra contra testes de cartões
//              (tabela tentativas, IP guardado só como hash com o secret IP_SAL).
//              Aviso por e-mail a cada apadrinhamento novo (binding AVISO, Cloudflare Email Service),
//              enviado depois de gravar: um erro no envio não impede o apadrinhamento.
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
      const reg = { id: novoId(), animalId, abrigoId, animalNome, amount: valor, name: limpa(d.name, 40), at: new Date().toISOString() };
      await env.DB.prepare('INSERT INTO apadrinhamentos (id, animal_id, abrigo_id, animal_nome, valor, nome, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(reg.id, reg.animalId, reg.abrigoId, reg.animalNome, reg.amount, reg.name, reg.at).run();
      const envio = enviaAviso(env, req, reg).catch((e) => console.error('aviso por e-mail falhou', e && e.message));
      if (ctx) ctx.waitUntil(envio);
      return json(reg, 201);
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
