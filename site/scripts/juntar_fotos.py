"""Junta a cada perfil inventado a sua foto do Unsplash e escreve os créditos.

Entrada: scripts/fotos_unsplash.txt (id do perfil, id da foto, autor, id da imagem).
Saída: campo "photo" em data/animais.json e CREDITOS-FOTOS.md.
As fotos são ilustrativas: os animais fotografados não são os perfis inventados.
"""
import json, pathlib

raiz = pathlib.Path(__file__).resolve().parent.parent
linhas = [l.split() for l in (raiz / "scripts/fotos_unsplash.txt").read_text().splitlines() if l.strip()]
fotos = {l[0]: {"id": l[1], "by": l[2]} for l in linhas}

caminho = raiz / "data/animais.json"
animais = json.loads(caminho.read_text())
for a in animais:
    f = fotos[a["id"]]
    a["photo"] = {"by": f["by"], "url": "https://unsplash.com/photos/" + f["id"]}
caminho.write_text(json.dumps(animais, ensure_ascii=False, separators=(",", ":")))

nomes = {a["id"]: a["form"]["Name"] for a in animais}
out = ["# Créditos das fotos", "",
       "As 48 fotos vêm do [Unsplash](https://unsplash.com) e estão sob a [Licença Unsplash](https://unsplash.com/license):",
       "uso gratuito, também comercial, sem atribuição obrigatória. Escolhemos só fotos marcadas como gratuitas (nenhuma é Unsplash+).",
       "Mesmo assim, damos crédito a cada fotógrafo.", "",
       "As fotos são ilustrativas. Os perfis (nomes, idades, histórias, abrigos) são inventados por script",
       "e os animais fotografados não são esses animais. Nenhuma foto vem dos dados da competição PetFinder.my.", "",
       "As cópias servidas pelo site foram reduzidas para 640 px e 320 px em WebP e estão guardadas no R2 `padrinho-rapido-fotos`.", "",
       "| Perfil | Nome inventado | Foto original | Fotógrafo |", "|---|---|---|---|"]
for l in linhas:
    out.append("| %s | %s | https://unsplash.com/photos/%s | [@%s](https://unsplash.com/@%s) |" % (l[0], nomes[l[0]], l[1], l[2], l[2]))
(raiz / "CREDITOS-FOTOS.md").write_text("\n".join(out) + "\n")
print(len(animais), "perfis com foto")
