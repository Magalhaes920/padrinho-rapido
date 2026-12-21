# Padrinho Rápido

Protótipo navegável para o hackathon Kaggle "PetFinder.my - AI Fur Good" (categoria Budget Deployment).

Os visitantes vêem os animais de abrigo ordenados pelo risco de ficarem mais de 100 dias sem adopção,
percebem porquê, e apadrinham com um valor mensal. Os abrigos vêem o risco enquanto preenchem o perfil
e podem pôr um widget no seu site.

## Páginas
- `#/` início · `#/animais` lista por risco · `#/animal/ID` perfil com o porquê do risco
- `#/apadrinhar/ID` apadrinhamento simulado · `#/recibo/ID` recibo simulado
- `#/abrigo/ID` painel do abrigo (adicionar animal e ver o risco na hora) · `#/widget` código do widget
- `#/meus` os meus apadrinhamentos (guardados no browser) · `#/historico/CHAVE` histórico pela ligação privada do e-mail
- `#/sobre` como funciona · `widget.html?abrigo=ID&lang=pt&n=3` widget para iframe

## Dados
Os 48 animais e 5 abrigos são inventados por `scripts/gerar_perfis.py` (semente fixa).
Nenhum dado da competição está aqui: os dados da PetFinder.my não podem ser redistribuídos.
Os retratos são desenhos SVG gerados no browser.

## Modelo
O site procura `model.js` na raiz (o LightGBM exportado para JS, semana 3). Se não o encontrar, usa
`js/demo-model.js`, uma aproximação feita com as taxas por grupo da semana 1, e mostra um aviso.
Os dois expõem `predict(form) -> {risk, rawRisk}` com os campos do formulário da PetFinder.my.

## Pagamentos
Todos simulados: não se pede cartão nem se cobra nada. Os apadrinhamentos ficam numa base de dados Cloudflare D1
(`padrinho-rapido-db`, tabela `apadrinhamentos`), através da API do Worker (`scripts/worker.js`):
`GET /api/apadrinhamentos`, `POST /api/apadrinhamentos`, `GET /api/apadrinhamentos/PR-XXXXXXXX`.
Os animais que um abrigo junta no painel continuam só no `localStorage` do browser.

Aviso por e-mail: cada apadrinhamento novo envia um e-mail ao abrigo (na demo, um endereço do autor a fazer de abrigo),
pelo Cloudflare Email Service (binding `AVISO`, remetente avisos@avisos.magalhaesraul.online). O envio corre depois de gravar:
se falhar, o apadrinhamento fica gravado na mesma.

Adopção simulada: no painel do abrigo, "Marcar adoptado" chama `POST /api/adopcoes`. O animal sai da lista
(tabela `adopcoes`) e os apadrinhamentos dele passam para o animal com mais risco do mesmo abrigo
(colunas `movido_de` e `movido_em`). O aviso ao padrinho é simulado: aparece no recibo e no painel, nada é enviado.

## Histórico sem conta
O site não tem login. O padrinho vê os seus apadrinhamentos de duas formas:
- No mesmo browser: cada recibo novo fica no `localStorage` (`pr_recibos`, até 100) e aparece em `#/meus`.
  A página actualiza os dados com `GET /api/recibos?ids=...` (por exemplo, se o animal foi adoptado e o apadrinhamento passou para outro).
- Em qualquer aparelho: o e-mail é opcional no apadrinhamento. Se for preenchido, o Worker envia uma ligação privada
  `/#/historico/CHAVE`. A chave é um HMAC do e-mail com o secret `HIST_SAL` (43 caracteres, não adivinhável), por isso o mesmo
  e-mail recebe sempre a mesma ligação e ela junta todos os apadrinhamentos feitos com esse e-mail. O e-mail não é guardado:
  na D1 fica só o SHA-256 da chave (coluna `padrinho`). A página lê `GET /api/historico` com a chave no cabeçalho `x-chave`.
  A ligação nunca é devolvida a quem faz o apadrinhamento: só vai no e-mail, para quem escreve o e-mail de outra pessoa não ver o histórico dela.
- Limites de envio (tabela `envios_email`, hash do e-mail, linhas apagadas ao fim de 24 horas): no máximo 3 e-mails por endereço
  e 100 no total por dia. Acima disso o apadrinhamento é gravado e o e-mail não é enviado.
- No plano grátis da Cloudflare, o Email Service só envia para endereços verificados na conta. Para enviar a qualquer padrinho
  é preciso o plano Workers Paid. Quando o envio é recusado, o recibo diz isso e fica guardado no browser.

## Protecção contra bots e abuso (semana 7)
- Cloudflare Turnstile (modo não interactivo) no apadrinhamento e no botão "Marcar adoptado" do painel do abrigo.
  O Worker verifica cada token na Cloudflare, com a acção certa (`apadrinhar` ou `adoptar`) e o domínio do site.
  Um POST sem token válido recebe 403.
- Limite de pedidos por IP no Worker (Workers Rate Limiting): 60 pedidos por minuto à API e 10 por minuto para gravar.
  Acima disso a resposta é 429.
- Regra contra testes de cartões (tabela `tentativas` na D1): no máximo 5 apadrinhamentos por ligação em 10 minutos
  e no máximo 3 tentativas abaixo de $3 numa hora. O IP fica guardado só como hash, e as linhas apagam-se ao fim de 24 horas.
- Valor entre $1 e $500, número inteiro.
- Abrigos só aparecem depois de aprovação manual: em `data/abrigos.json` só os que têm `"aprovado": true` contam,
  no site e na API. O Hope Lantern Shelter está pendente, para mostrar a regra.
- Chaves só como secrets do Worker (`TURNSTILE_SECRET`, `IP_SAL`, `HIST_SAL`). A sitekey do Turnstile em `js/core.js` é pública por natureza.

## Publicar
Na Cloudflare: Worker com Static Assets (`ASSETS`), as fotos num bucket R2 (`FOTOS`) e a base de dados D1 (`DB`).
O script do Worker está em `scripts/worker.js`. Bindings: `ASSETS`, `DB` (D1), `FOTOS` (R2),
`LIMITE_API` e `LIMITE_ESCRITA` (ratelimit), `AVISO` e `HISTORICO` (send_email), secrets `TURNSTILE_SECRET`, `IP_SAL` e `HIST_SAL`.
Os ficheiros publicados, `model.js` incluído, são copiados para `fonte/` no bucket R2 todas as segundas às 03:00 UTC
(cron `0 3 * * 1`, função `scheduled` do Worker).
O `model.js` (LightGBM exportado, 154 KB) não está nesta pasta: está publicado no site, em `fonte/model.js` no R2
e no Output da versão 3 do notebook Kaggle `padrinho-rapido-semana2`.

Licença: MIT (ver LICENSE.txt).
