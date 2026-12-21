"""Gera os perfis INVENTADOS do protótipo Padrinho Rápido.

Nenhum valor vem do dataset da competição: nomes, abrigos, idades, textos e números são sorteados aqui,
com uma semente fixa para o resultado ser sempre o mesmo. Os códigos de raça, cor e tamanho seguem o
formulário da PetFinder.my, porque é esse o formato que o modelo espera.

Uso:  python3 gerar_perfis.py ../site/data
"""
import json
import random
import sys
from pathlib import Path

SEED = 2026
N_ANIMALS = 48

SHELTERS = [
    {"id": "casa-dos-bigodes", "name": "Casa dos Bigodes", "city": "Luanda"},
    {"id": "patas-da-ilha", "name": "Patas da Ilha", "city": "Luanda"},
    {"id": "refugio-kalunga", "name": "Refúgio Kalunga", "city": "Benguela"},
    {"id": "abrigo-sol-nascente", "name": "Abrigo Sol Nascente", "city": "Huambo"},
    {"id": "cantinho-do-focinho", "name": "Cantinho do Focinho", "city": "Lubango"},
]
PENDENTES = [{"id": "abrigo-esperanca", "name": "Abrigo Esperança", "city": "Malanje", "aprovado": False}]

DOG_NAMES = ["Bóbi", "Kiko", "Tobias", "Zuca", "Simba", "Rex", "Faísca", "Bolinha", "Tico", "Malanje",
             "Duque", "Pirata", "Nino", "Bento", "Caju", "Fubá", "Leão", "Trovão", "Kalu", "Chico",
             "Jimbo", "Sansão", "Lobo", "Biscoito"]
CAT_NAMES = ["Nala", "Mel", "Pipoca", "Kianda", "Luna", "Mimi", "Canela", "Tigre", "Bia", "Nina",
             "Fumo", "Paçoca", "Tita", "Zara", "Sombra", "Lua", "Kika", "Ginga", "Mia", "Bolacha",
             "Amora", "Pantufa", "Pérola", "Estrela"]

# Codes of the PetFinder.my form (only the ones the site shows by name).
DOG_BREEDS = [307, 307, 307, 307, 179]          # 307 = Mixed Breed, 179 = Poodle
CAT_BREEDS = [266, 266, 266, 265, 264, 299]     # Domestic Short/Medium/Long Hair, Tabby
COLORS = [1, 2, 3, 4, 5, 6, 7]                  # Black, Brown, Golden, Yellow, Cream, Gray, White

TRAITS = [  # (English, Portuguese) written so they work for any sex
    ("has a calm, gentle temper", "tem um feitio calmo e meigo"),
    ("loves to play and explore", "adora brincar e explorar"),
    ("needs a few days to trust people, then is all cuddles", "precisa de uns dias para ganhar confiança, depois é só carinho"),
    ("is great with children", "dá-se muito bem com crianças"),
    ("lives well with other pets", "convive bem com outros animais"),
    ("likes to be brushed", "gosta de mimos e de escovas"),
    ("likes to sleep in the sun", "gosta de dormir ao sol"),
    ("pays attention to everything and learns fast", "presta atenção a tudo e aprende depressa"),
    ("is afraid of loud noises", "tem medo de barulhos fortes"),
    ("follows people around the house", "segue as pessoas pela casa"),
]
ORIGINS = [
    ("came to the shelter from a busy market", "chegou ao abrigo vindo de um mercado"),
    ("came to the shelter when the family moved away", "chegou ao abrigo quando a família se mudou"),
    ("came to the shelter on a night of heavy rain", "chegou ao abrigo numa noite de chuva forte"),
    ("was born at the shelter", "nasceu no abrigo"),
    ("came to the shelter from near a school", "chegou ao abrigo vindo de perto de uma escola"),
]


def pick(rng, items, k):
    return rng.sample(items, k)


def description(rng, name, is_dog, words_target):
    """Short or long text in two languages. The model only counts words, so length varies on purpose."""
    if words_target == 0:
        return "", ""
    trait_a, trait_b = pick(rng, TRAITS, 2)
    origin = rng.choice(ORIGINS)
    if words_target < 12:
        return (f"{name} {trait_a[0]}.", f"{name} {trait_a[1]}.")
    en = f"{name} {origin[0]}. The team says {name} {trait_a[0]} and {trait_b[0]}."
    pt = f"{name} {origin[1]}. A equipa conta que {name} {trait_a[1]} e {trait_b[1]}."
    if words_target > 30:
        en += (" The team says the first days in a new home are easier with a quiet corner and a fixed routine."
               " Ready to meet a family that has time for daily play.")
        pt += (" A equipa diz que os primeiros dias numa casa nova correm melhor com um canto calmo e rotina fixa."
               " Pronto para conhecer uma família com tempo para brincar todos os dias.")
    return en, pt


def make_animal(rng, i):
    is_dog = i % 2 == 0
    names = DOG_NAMES if is_dog else CAT_NAMES
    name = names[(i // 2) % len(names)]
    # Age in months: many young animals, a tail of adults and seniors.
    age = rng.choice([1, 2, 2, 3, 4, 6, 8, 10, 12, 18, 24, 36, 48, 60, 84, 108])
    quantity = 1 if rng.random() < 0.85 else rng.choice([2, 3, 4])
    photos = rng.choice([0, 0, 1, 1, 2, 3, 3, 4, 5, 6, 8])
    words = rng.choice([0, 5, 8, 20, 20, 25, 40, 45])
    desc_en, desc_pt = description(rng, name, is_dog, words)
    color1 = rng.choice(COLORS)
    color2 = rng.choice([0, 0] + [c for c in COLORS if c != color1])
    vacc = rng.choice([1, 1, 2, 3])
    deworm = rng.choice([1, 1, 2, 3])
    steril = rng.choice([1, 2, 2, 3])
    shelter = SHELTERS[i % len(SHELTERS)]
    return {
        "id": f"a{i + 1:02d}",
        "shelter": shelter["id"],
        "daysWaiting": rng.choice([3, 7, 12, 20, 34, 41, 58, 75, 96, 130]),
        "sex": None,  # filled below from Gender
        "look": {"spots": rng.random() < 0.35, "earsUp": rng.random() < 0.5},
        "descEn": desc_en,
        "descPt": desc_pt,
        # Form fields, same names as the PetFinder.my form (what the model reads).
        "form": {
            "Type": 1 if is_dog else 2,
            "Name": name,
            "Age": age,
            "Breed1": rng.choice(DOG_BREEDS if is_dog else CAT_BREEDS),
            "Breed2": 0,
            "Gender": 3 if quantity > 1 else rng.choice([1, 2]),
            "Color1": color1,
            "Color2": color2,
            "Color3": 0,
            "MaturitySize": rng.choice([1, 2, 2, 2, 3]),
            "FurLength": rng.choice([1, 1, 2, 3]),
            "Vaccinated": vacc,
            "Dewormed": deworm,
            "Sterilized": steril,
            "Health": 1 if rng.random() < 0.9 else 2,
            "Quantity": quantity,
            "Fee": 0 if rng.random() < 0.8 else rng.choice([50, 100, 150]),
            "State": 0,  # outside Malaysia: the model treats it as an unknown state
            "VideoAmt": 1 if rng.random() < 0.1 else 0,
            "PhotoAmt": photos,
            "Description": desc_en,
        },
    }


def main(out_dir):
    rng = random.Random(SEED)
    animals = [make_animal(rng, i) for i in range(N_ANIMALS)]
    for a in animals:
        a["sex"] = {1: "m", 2: "f", 3: "mix"}[a["form"]["Gender"]]
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    (out / "animais.json").write_text(json.dumps(animals, ensure_ascii=False, indent=1), encoding="utf-8")
    # Semana 7: só os abrigos aprovados à mão ("aprovado": true) aparecem no site e na API.
    # O Abrigo Esperança fica pendente, para mostrar a regra.
    abrigos = [dict(x, aprovado=True) for x in SHELTERS] + PENDENTES
    (out / "abrigos.json").write_text(json.dumps(abrigos, ensure_ascii=False, indent=1), encoding="utf-8")
    dogs = sum(a["form"]["Type"] == 1 for a in animals)
    print(f"{len(animals)} perfis inventados ({dogs} cães, {len(animals) - dogs} gatos), {len(SHELTERS)} abrigos -> {out}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "data")
