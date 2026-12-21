# Padrinho Rápido

A site and an embeddable widget where anyone can sponsor, with a small monthly gift, the shelter animals most at risk of
waiting more than 100 days for adoption. Built for the Kaggle hackathon **PetFinder.my - AI Fur Good** (Budget Deployment).

*Em português: o README do site está em [`site/README.md`](site/README.md).*

- Live demo: https://padrinho-rapido.projectos-pessoais.workers.dev
- The risk model (LightGBM, ROC AUC 0.754 with 5 folds grouped by rescuer) runs **in the browser**, so inference costs nothing.
- Hosting fits the Cloudflare free plan: 0 USD per month for 1,000 active users (see [costs and impact](notebooks/padrinho_rapido_custos_impacto.ipynb)).
- All payments are **simulated**. No card is asked for and nothing is charged.
- Each new sponsorship sends the shelter an e-mail (Cloudflare Email Service). In the demo it goes to one address standing in for the shelter.
- No account needed: the browser keeps each sponsor's receipts ("My sponsorships" page). A sponsor can also leave an e-mail to get a private history link; the database stores only a hash of that key, never the address.
- The 5 demo shelters are invented, in Malaysian cities (Kuala Lumpur, Penang, Johor Bahru, Ipoh, Kota Kinabalu); a 6th (Kuching) stays pending to show manual approval.

## What is in this repository

| Path | What it is |
|---|---|
| `notebooks/padrinho_rapido_semana1.ipynb` | Data exploration and 3 baselines (runs on Kaggle with the competition data) |
| `notebooks/padrinho_rapido_semana2.ipynb` | LightGBM model, compared fold by fold with logistic regression |
| `notebooks/padrinho_rapido_semana3.ipynb` | Calibration, error analysis, export to `model.js`, 200 invented test cases |
| `notebooks/padrinho_rapido_final.ipynb` | Final notebook: everything above end to end, as attached to the Kaggle Writeup |
| `notebooks/padrinho_rapido_custos_impacto.ipynb` | Monthly cost per 1,000 active users against expected fundraising, 3 scenarios |
| `site/` | Static site and widget (HTML, CSS, JS), 48 invented animals and 5 invented shelters in Malaysia |
| `site/scripts/worker.js` | Cloudflare Worker: API on D1, photos from R2, Turnstile, rate limits, e-mail notice, weekly backup |
| `site/scripts/gerar_perfis.py` | Generates the invented profiles (fixed seed) |
| `db/schema.sql` | D1 tables |
| `wrangler.jsonc` | Worker configuration |

## Competition data is not here

The PetFinder.my data may only be used for the competition and may not be redistributed. This repository has **no rows, IDs,
descriptions or photos** from it. The animals on the site are invented by `site/scripts/gerar_perfis.py`; the photos are from
Unsplash (credits in `site/CREDITOS-FOTOS.md`). `site/model.js` holds only the trained trees (thresholds and leaf values).
The 200 test cases made by the week 3 notebook are invented too. `.gitignore` blocks CSV files and the competition folders.

## Reproduce the model

1. Join the competition on Kaggle and accept the rules.
2. Create a notebook, add the competition data with **Add Input**, upload `notebooks/padrinho_rapido_semana3.ipynb` and click **Run All**
   (CPU is enough). It finds `train.csv` by itself.
3. Download `model.js` and `casos_teste_200.csv` from the **Output** tab and put `model.js` in `site/`.
   Or run the **Buscar model.js do site** workflow in GitHub Actions, which copies the published one.

Without `model.js` the site still works with `site/js/demo-model.js`, a rough approximation, and shows a warning.

## Run the site

Needs a Cloudflare account (free plan) and Node.js.

```bash
npx wrangler d1 create padrinho-rapido-db          # put the id in wrangler.jsonc
npx wrangler d1 execute padrinho-rapido-db --remote --file db/schema.sql
npx wrangler r2 bucket create padrinho-rapido-fotos
npx wrangler secret put TURNSTILE_SECRET            # from a Turnstile widget for your domain
npx wrangler secret put IP_SAL                      # any long random string
npx wrangler secret put HIST_SAL                    # another long random string (private history links)
npx wrangler deploy
```

For the e-mail notice: turn on Cloudflare Email Sending for a domain you own, verify the shelter's address,
put it in `wrangler.jsonc` (`send_email` and `AVISO_PARA`) and change the sender in `site/scripts/worker.js`.
The `HISTORICO` binding sends the private history link to sponsors; on the free plan Cloudflare only delivers to verified addresses.

Then replace the Turnstile **site key** in `site/js/core.js` with the one from your widget.

Photos: download each Unsplash photo listed in `site/scripts/fotos_unsplash.txt`, convert it to WebP at 640 px and 320 px wide,
and upload them as `fotos/aNN.webp` and `fotos/aNN-p.webp`, for example
`npx wrangler r2 object put padrinho-rapido-fotos/fotos/a01.webp --file a01.webp --remote`. For a quick local look: `npx wrangler dev`.
The free plan allows 5 cron triggers per account; the weekly backup uses one.

## Licence

Code: MIT (see `LICENSE`). Documentation: CC BY 4.0.
