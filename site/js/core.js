// Padrinho Rapido: shared code for the site and the widget (data, model, explanations, photos, texts).
(function (root) {
  "use strict";

  // ---------- Texts (Portuguese and English) ----------
  var T = {
    pt: {
      tagline: "Apadrinha os animais que mais arriscam ficar esquecidos no abrigo.",
      navAnimals: "Animais", navShelter: "Para abrigos", navWidget: "Widget", navAbout: "Como funciona",
      protoBanner: "Protótipo de demonstração: os perfis e os abrigos são inventados, as fotos são ilustrativas (Unsplash) e nenhum pagamento é real.",
      photoOf: "Fotografia ilustrativa de {n}", photoCredit: "Foto ilustrativa:",
      demoModelNote: "Risco calculado com o modelo de demonstração. O modelo treinado (LightGBM) entra na próxima versão.",
      realModelNote: "Risco calculado no teu browser pelo modelo treinado (LightGBM).",
      heroTitle: "Ajuda os animais que estão há mais tempo à espera de família.",
      heroText: "Escolhes um animal e dás um valor por mês. O abrigo usa-o em comida, vacinas e veterinário até ele ser adoptado.",
      heroCta: "Escolher um animal", heroCta2: "Tenho um abrigo",
      step1t: "Escolhe um animal", step1: "Os que arriscam esperar mais tempo aparecem primeiro, com o porquê.",
      step2t: "Escolhe quanto dás", step2: "$3, $5, $10 ou outro valor por mês. Cancelas quando quiseres.",
      step3t: "O abrigo cuida dele", step3: "O dinheiro vai para o dia-a-dia do animal até ele encontrar família.",
      stat1: "dos animais no topo da lista ficaram mesmo mais de 100 dias à espera",
      stat2: "ao acaso", stat3: "servidores de ML a pagar: o risco calcula-se no teu browser",
      statNote: "Validação com dados da PetFinder.my (Malásia), 5 dobras separadas por abrigo.",
      needNow: "Precisam de ajuda agora", seeAll: "Ver todos os {n} animais",
      listTitle: "Escolhe um animal para apadrinhar", listIntro: "Os que correm mais risco de ficar muito tempo sem família aparecem primeiro.",
      all: "Todos", dogs: "Cães", cats: "Gatos", allShelters: "Todos os abrigos",
      risk: "Risco", riskHigh: "Risco alto", riskMid: "Risco médio", riskLow: "Risco baixo",
      riskLong: "Probabilidade de ficar mais de 100 dias sem adopção",
      waiting: "à espera há {n} dias", sponsorBtn: "Apadrinhar", details: "Ver perfil",
      dog: "Cão", cat: "Gato", group: "Grupo de {n}",
      male: "Macho", female: "Fêmea", mixed: "Vários",
      ageM: "{n} meses", ageM1: "1 mês", ageY: "{n} anos", ageY1: "1 ano",
      sponsors: "{n} padrinhos", sponsors1: "1 padrinho", noSponsors: "Ainda sem padrinho",
      whyTitle: "Porque é que o risco é este",
      whyIntro: "Comparamos este perfil com o mesmo perfil mudando um campo de cada vez.",
      helpsTitle: "O que o abrigo pode fazer para ajudar", fixedTitle: "O que pesa e não se muda",
      noHelps: "O perfil já está bem preenchido: mudar fotos, texto ou cuidados quase não mexe no risco.",
      wPhotos: "Com {n} fotos em vez de {m}", wDesc: "Com uma descrição mais completa", wVacc: "Se for vacinado",
      wDeworm: "Se for desparasitado", wSteril: "Se for esterilizado", wFee: "Sem taxa de adopção",
      wAge: "A idade ({a}) face a um animal de 2 meses", wQty: "Estar num grupo de {n} face a um só animal",
      wType: "Ser {t} em vez de {o}",
      points: "{d} pontos", lowers: "desce para {p}", raises: "sobe {d} pontos",
      facts: "Ficha", fAge: "Idade", fSex: "Sexo", fBreed: "Raça", fSize: "Porte", fFur: "Pêlo",
      fVacc: "Vacinado", fDeworm: "Desparasitado", fSteril: "Esterilizado", fHealth: "Saúde",
      fPhotos: "Fotos no perfil", fFee: "Taxa de adopção", fShelter: "Abrigo",
      yes: "Sim", no: "Não", notSure: "Não sabe", healthy: "Saudável", minor: "Lesão ligeira", serious: "Lesão séria",
      small: "Pequeno", medium: "Médio", large: "Grande", xlarge: "Muito grande",
      short: "Curto", mediumFur: "Médio", long: "Comprido", free: "Grátis",
      sponsorTitle: "Apadrinhar {name}", sponsorIntro: "Escolhe quanto queres dar por mês. Podes cancelar quando quiseres.",
      perMonth: "por mês", otherAmount: "Outro valor", yourName: "O teu nome (aparece no recibo)",
      yourNameHint: "Opcional", confirm: "Confirmar apadrinhamento simulado",
      simNote: "Simulação: não pedimos cartão e nenhum dinheiro é cobrado. Na versão final o pagamento passa por um serviço de pagamentos em modo de teste.",
      whereMoney: "Para onde vai o dinheiro", whereMoneyText: "O valor vai para o abrigo de {name}: comida, vacinas e veterinário. Se {name} encontrar família, o apadrinhamento passa para o animal com mais risco do mesmo abrigo e avisamos-te.",
      receiptTitle: "Obrigado, padrinho!", receiptText: "{name} tem mais um padrinho. Este é o teu recibo simulado.",
      receiptNo: "Recibo n.º", amount: "Valor", date: "Data", backList: "Voltar à lista", seeShelter: "Ver o painel do abrigo",
      shelterTitle: "Painel do abrigo", shelterIntro: "Adiciona um animal em 2 minutos. Enquanto preenches, vês a hipótese de ele esperar mais de 100 dias e o que a pode baixar.",
      chooseShelter: "Abrigo", statAnimals: "Animais", statHigh: "Urgentes", statSponsored: "Apadrinhados",
      statBalance: "Saldo mensal simulado", addTitle: "Adicionar um animal", addIntro: "O risco actualiza enquanto preenches.",
      name: "Nome", type: "Tipo", ageMonths: "Idade (meses)", quantity: "Quantos animais no perfil", photos: "Número de fotos",
      description: "Descrição", color: "Cor principal", fee: "Taxa de adopção",
      addBtn: "Adicionar à lista", added: "{name} foi adicionado. Fica guardado só neste browser.",
      addedTag: "Adicionado por ti", liveRisk: "Risco estimado agora", tableAnimal: "Animal", tableRisk: "Urgência",
      tableSponsors: "Padrinhos", tableWaiting: "Dias à espera",
      widgetTitle: "Widget para o site do abrigo",
      widgetIntro: "Um abrigo cola este código no seu site e mostra os animais que mais precisam de padrinho, sempre actualizados.",
      widgetCode: "Código para colar", copy: "Copiar", copied: "Copiado",
      widgetPreview: "Pré-visualização", widgetLang: "Língua",
      aboutTitle: "Como funciona",
      footer: "Padrinho Rápido · protótipo para o hackathon PetFinder.my AI Fur Good · código aberto (MIT)",
      navSponsor: "Apadrinhar",
      skip: "Saltar para o conteúdo",
      urgHigh: "Urgente",
      urgMid: "Precisa de ajuda",
      urgLow: "Menos urgente",
      chance: "{p} de hipótese de esperar mais de 100 dias",
      waitingCap: "À espera há {n} dias",
      sponsorName: "Apadrinhar {name}",
      heroEyebrow: "Apadrinhamento de animais de abrigo",
      heroTrust: "A partir de $3 por mês. Cancelas quando quiseres.",
      heroCardLabel: "Quem precisa mais agora",
      featTitle: "{name} está à espera de família há {n} dias.",
      featText: "{what}, no {shelter}. Segundo o modelo, é dos animais com mais risco de ficar muito tempo sem ser adoptado. Com $5 por mês pagas a comida e as vacinas enquanto espera.",
      featMore: "Ou vê os outros {n} animais",
      howShort: "Apadrinhar demora um minuto",
      urgText: "Urgente",
      howTitle: "Como apadrinhar",
      moneyTitle: "Para onde vai o teu dinheiro",
      money1: "Comida e abrigo",
      money2: "Vacinas e desparasitação",
      money3: "Consultas e tratamentos no veterinário",
      moneyNote: "Se o teu afilhado for adoptado, avisamos-te e o apoio passa para o animal mais urgente do mesmo abrigo.",
      shelterCtaTitle: "Tens um abrigo?",
      shelterCtaText: "Publica um animal em 2 minutos com os campos de sempre. Enquanto escreves, vês o que o pode ajudar a ser adoptado mais depressa.",
      shelterCtaBtn: "Adicionar um animal",
      shelterCta2: "Mostrar os animais no meu site",
      proofTitle: "Como sabemos quem precisa mais",
      searchLabel: "Procurar pelo nome",
      searchPh: "Ex.: Bolinha",
      onlyUrgent: "Só urgentes",
      count: "{n} animais",
      count1: "1 animal",
      noResults: "Nenhum animal com estes filtros.",
      clearFilters: "Limpar filtros",
      legend: "Urgente: 45% ou mais de hipótese de esperar mais de 100 dias por família. Precisa de ajuda: entre 28% e 45%. Num animal ao acaso, a hipótese é de 28%.",
      whyNeeds: "Porque precisa de ajuda",
      whyNeedsText: "{name} tem {p} de hipótese de esperar mais de 100 dias por família. Num animal ao acaso, essa hipótese é de 28%.",
      sponsorBoxText: "A partir de $3 por mês. Cancelas quando quiseres.",
      atShelter: "Abrigo {s}",
      moreFixed: "Ver o que pesa e não se muda",
      stepAmount: "Quanto queres dar por mês?",
      stepName: "Como queres aparecer no recibo?",
      stepConfirm: "Confirma",
      summary: "Resumo",
      summaryAnimal: "Animal",
      confirmAmt: "Confirmar {amt} por mês",
      amountError: "Escreve um valor entre $1 e $500.", saveError: "Não foi possível guardar o apadrinhamento. Tenta outra vez.", saving: "A guardar…",
      savedTitle: "Apadrinhamentos guardados", savedIntro: "Lidos da base de dados de teste. O saldo é a soma destes valores.", savedNone: "Ainda não há apadrinhamentos guardados para este abrigo.", savedError: "Não foi possível ler os apadrinhamentos agora.", sponsorCol: "Padrinho", anonymous: "Anónimo", loading: "A carregar…",
      tableAdopt: "Adopção", adoptBtn: "Marcar adoptado", adoptConfirm: "Confirmar adopção", adoptError: "Não foi possível registar a adopção.", tsWait: "A verificação anti-robô ainda não terminou. Espera um segundo e tenta outra vez.", tsLabel: "Verificação anti-robô (Cloudflare Turnstile)",
      adoptedOk: "{name} foi adoptado e saiu da lista.", movedOk: "{n} apadrinhamento(s) passaram para {to}, o animal com mais risco deste abrigo, e o padrinho foi avisado (aviso simulado).",
      movedFromShort: "antes: {from}, adoptado", movedNotice: "Aviso ao padrinho (simulado): {from} foi adoptado. Este apadrinhamento passou para {to}, o animal com mais risco do mesmo abrigo.",
      nextTitle: "O que acontece agora",
      next1: "O abrigo recebe o teu apoio todos os meses.",
      next2: "Quando houver novidades de {name}, avisamos-te.",
      next3: "Se {name} for adoptado, o apoio passa para o animal mais urgente do mesmo abrigo.",
      tabAdd: "Adicionar animal",
      tabMine: "Os meus animais ({n})",
      tabWidget: "Widget para o meu site",
      grp1: "Quem é",
      grp2: "Como é",
      grp3: "Saúde e cuidados",
      grp4: "O anúncio",
      nameHint: "É assim que os padrinhos o vão conhecer.",
      qtyHint: "Mais de 1 se o anúncio for de uma ninhada ou de um grupo.",
      photosHint: "Quantas fotos vais pôr no anúncio.",
      feeHint: "0 se a adopção for grátis.",
      descHint: "Conta como ele é. Uma descrição mais completa ajuda.",
      nameError: "Escreve o nome do animal.",
      publishBtn: "Publicar na lista de padrinhos",
      previewTitle: "Como vai aparecer",
      previewHelps: "Para ser adoptado mais depressa",
      addedOk: "{name} já está na lista de padrinhos. Fica guardado só neste browser.",
      seeAnimal: "Ver {name}",
      mineTitle: "Os teus animais",
      mineIntro: "Do mais urgente para o menos urgente.",
      tableAction: "Perfil",
      widgetSteps: "Escolhe o abrigo e a língua, copia o código e cola-o no teu site.",
      notFound: "Página não encontrada.", lang: "EN",
      footMine: "Os meus apadrinhamentos",
      emailLabel: "E-mail", emailHint: "Opcional. Para receberes uma ligação privada com o teu histórico, que abre em qualquer telemóvel ou computador. Não guardamos o teu e-mail.",
      emailError: "Este e-mail não parece válido.",
      mineHistTitle: "Os meus apadrinhamentos", mineHistIntro: "Sem conta e sem palavra-passe: este browser guarda os recibos dos apadrinhamentos que fizeste aqui.",
      mineHistNone: "Ainda não fizeste nenhum apadrinhamento neste browser.", mineHistOther: "Apadrinhaste noutro telemóvel ou computador? Abre a ligação privada que enviámos para o teu e-mail.",
      mineHistLocal: "Guardado só neste browser. Se limpares os dados do browser, a lista desaparece, mas os recibos continuam guardados.",
      mineHistTotal: "{n} apadrinhamento(s), {amt} por mês no total",
      histTitle: "O teu histórico", histIntro: "Esta ligação privada mostra os apadrinhamentos feitos com o teu e-mail. Não a partilhes.",
      histNone: "Não há apadrinhamentos para esta ligação.", histBad: "Esta ligação não é válida. Confirma que copiaste o endereço inteiro do e-mail.",
      histSaved: "Também ficaram guardados neste browser, em Os meus apadrinhamentos.", histError: "Não foi possível ler o histórico agora. Tenta outra vez daqui a pouco.",
      emailSent: "Enviámos para {email} a ligação privada do teu histórico.",
      emailNotVerified: "Não conseguimos enviar o e-mail para {email}: neste protótipo, o serviço de e-mail só envia para endereços confirmados. O recibo ficou guardado neste browser, em Os meus apadrinhamentos.",
      emailLimit: "Já enviámos vários e-mails para {email} hoje, por isso não enviámos outro. Usa a ligação que já recebeste: ela mostra também este apadrinhamento.",
      emailFailed: "Não conseguimos enviar o e-mail para {email}. O recibo ficou guardado neste browser, em Os meus apadrinhamentos.",
      seeMine: "Ver os meus apadrinhamentos",
      colors: { 1: "Preto", 2: "Castanho", 3: "Dourado", 4: "Amarelo", 5: "Creme", 6: "Cinzento", 7: "Branco" },
      breeds: { 307: "Rafeiro (sem raça definida)", 179: "Caniche", 266: "Doméstico de pêlo curto", 265: "Doméstico de pêlo médio", 264: "Doméstico de pêlo comprido", 299: "Tigrado" }
    },
    en: {
      tagline: "Sponsor the shelter pets most at risk of being left behind.",
      navAnimals: "Animals", navShelter: "For shelters", navWidget: "Widget", navAbout: "How it works",
      protoBanner: "Demo prototype: the profiles and shelters are made up, the photos are illustrative (Unsplash) and no payment is real.",
      photoOf: "Illustrative photo of {n}", photoCredit: "Illustrative photo:",
      demoModelNote: "Risk from the demo model. The trained model (LightGBM) comes in the next version.",
      realModelNote: "Risk computed in your browser by the trained model (LightGBM).",
      heroTitle: "Help the pets that have waited longest for a family.",
      heroText: "Pick a pet and give a monthly amount. The shelter spends it on food, vaccines and the vet until the pet is adopted.",
      heroCta: "Choose a pet", heroCta2: "I run a shelter",
      step1t: "Pick a pet", step1: "Pets most likely to wait longest come first, with the reasons.",
      step2t: "Pick an amount", step2: "$3, $5, $10 or another amount a month. Cancel any time.",
      step3t: "The shelter cares for them", step3: "The money pays for the pet's day-to-day care until they find a family.",
      stat1: "of the pets at the top of the list really waited more than 100 days",
      stat2: "at random", stat3: "ML servers to pay for: the risk is computed in your browser",
      statNote: "Validated on PetFinder.my data (Malaysia), 5 folds split by shelter.",
      needNow: "Need help now", seeAll: "See all {n} pets",
      listTitle: "Choose a pet to sponsor", listIntro: "Pets most at risk of a long wait for a family come first.",
      all: "All", dogs: "Dogs", cats: "Cats", allShelters: "All shelters",
      risk: "Risk", riskHigh: "High risk", riskMid: "Medium risk", riskLow: "Low risk",
      riskLong: "Chance of waiting more than 100 days for adoption",
      waiting: "waiting for {n} days", sponsorBtn: "Sponsor", details: "See profile",
      dog: "Dog", cat: "Cat", group: "Group of {n}",
      male: "Male", female: "Female", mixed: "Mixed",
      ageM: "{n} months", ageM1: "1 month", ageY: "{n} years", ageY1: "1 year",
      sponsors: "{n} sponsors", sponsors1: "1 sponsor", noSponsors: "No sponsor yet",
      whyTitle: "Why the risk is what it is",
      whyIntro: "We compare this profile with the same profile, changing one field at a time.",
      helpsTitle: "What the shelter can do to help", fixedTitle: "What matters but cannot change",
      noHelps: "The profile is already well filled in: more photos, text or care barely move the risk.",
      wPhotos: "With {n} photos instead of {m}", wDesc: "With a fuller description", wVacc: "If vaccinated",
      wDeworm: "If dewormed", wSteril: "If sterilized", wFee: "With no adoption fee",
      wAge: "Age ({a}) compared with a 2-month-old", wQty: "Being in a group of {n} instead of alone",
      wType: "Being a {t} rather than a {o}",
      points: "{d} points", lowers: "drops to {p}", raises: "adds {d} points",
      facts: "Details", fAge: "Age", fSex: "Sex", fBreed: "Breed", fSize: "Size", fFur: "Fur",
      fVacc: "Vaccinated", fDeworm: "Dewormed", fSteril: "Sterilized", fHealth: "Health",
      fPhotos: "Photos in profile", fFee: "Adoption fee", fShelter: "Shelter",
      yes: "Yes", no: "No", notSure: "Not sure", healthy: "Healthy", minor: "Minor injury", serious: "Serious injury",
      small: "Small", medium: "Medium", large: "Large", xlarge: "Extra large",
      short: "Short", mediumFur: "Medium", long: "Long", free: "Free",
      sponsorTitle: "Sponsor {name}", sponsorIntro: "Choose how much to give each month. You can cancel any time.",
      perMonth: "per month", otherAmount: "Other amount", yourName: "Your name (shown on the receipt)",
      yourNameHint: "Optional", confirm: "Confirm simulated sponsorship",
      simNote: "Simulation: we ask for no card and no money is charged. In the final version payment goes through a payment service in test mode.",
      whereMoney: "Where the money goes", whereMoneyText: "The money goes to {name}'s shelter: food, vaccines and the vet. If {name} is adopted, the sponsorship moves to the highest-risk pet at the same shelter and we let you know.",
      receiptTitle: "Thank you, sponsor!", receiptText: "{name} has one more sponsor. This is your simulated receipt.",
      receiptNo: "Receipt no.", amount: "Amount", date: "Date", backList: "Back to the list", seeShelter: "See the shelter panel",
      shelterTitle: "Shelter panel", shelterIntro: "Add a pet in 2 minutes. As you type, you see its chance of waiting over 100 days and what could lower it.",
      chooseShelter: "Shelter", statAnimals: "Pets", statHigh: "Urgent", statSponsored: "Sponsored",
      statBalance: "Simulated monthly balance", addTitle: "Add a pet", addIntro: "The risk updates as you type.",
      name: "Name", type: "Type", ageMonths: "Age (months)", quantity: "Pets in the profile", photos: "Number of photos",
      description: "Description", color: "Main colour", fee: "Adoption fee",
      addBtn: "Add to the list", added: "{name} was added. It is saved in this browser only.",
      addedTag: "Added by you", liveRisk: "Estimated risk now", tableAnimal: "Pet", tableRisk: "Urgency",
      tableSponsors: "Sponsors", tableWaiting: "Days waiting",
      widgetTitle: "Widget for the shelter's website",
      widgetIntro: "A shelter pastes this code into its website to show the pets that most need a sponsor, always up to date.",
      widgetCode: "Code to paste", copy: "Copy", copied: "Copied",
      widgetPreview: "Preview", widgetLang: "Language",
      aboutTitle: "How it works",
      footer: "Padrinho Rápido · prototype for the PetFinder.my AI Fur Good hackathon · open source (MIT)",
      navSponsor: "Sponsor",
      skip: "Skip to content",
      urgHigh: "Urgent",
      urgMid: "Needs help",
      urgLow: "Less urgent",
      chance: "{p} chance of waiting over 100 days",
      waitingCap: "Waiting for {n} days",
      sponsorName: "Sponsor {name}",
      heroEyebrow: "Shelter pet sponsorship",
      heroTrust: "From $3 a month. Cancel any time.",
      heroCardLabel: "Who needs it most now",
      featTitle: "{name} has been waiting {n} days for a family.",
      featText: "{what}, at {shelter}. The model says this is one of the pets most likely to wait a long time for adoption. $5 a month pays for food and vaccines while they wait.",
      featMore: "Or see the other {n} pets",
      howShort: "Sponsoring takes a minute",
      urgText: "Urgent",
      howTitle: "How sponsoring works",
      moneyTitle: "Where your money goes",
      money1: "Food and shelter",
      money2: "Vaccines and deworming",
      money3: "Vet visits and treatment",
      moneyNote: "If your pet is adopted, we let you know and the support moves to the most urgent pet at the same shelter.",
      shelterCtaTitle: "Run a shelter?",
      shelterCtaText: "Post a pet in 2 minutes with the usual fields. As you type, you see what could help it get adopted sooner.",
      shelterCtaBtn: "Add a pet",
      shelterCta2: "Show the pets on my website",
      proofTitle: "How we know who needs it most",
      searchLabel: "Search by name",
      searchPh: "E.g. Bolinha",
      onlyUrgent: "Urgent only",
      count: "{n} pets",
      count1: "1 pet",
      noResults: "No pets match these filters.",
      clearFilters: "Clear filters",
      legend: "Urgent: 45% or higher chance of waiting over 100 days for a family. Needs help: between 28% and 45%. For a random pet the chance is 28%.",
      whyNeeds: "Why they need help",
      whyNeedsText: "{name} has a {p} chance of waiting over 100 days for a family. For a random pet, that chance is 28%.",
      sponsorBoxText: "From $3 a month. Cancel any time.",
      atShelter: "{s} shelter",
      moreFixed: "See what matters but cannot change",
      stepAmount: "How much a month?",
      stepName: "How should you appear on the receipt?",
      stepConfirm: "Confirm",
      summary: "Summary",
      summaryAnimal: "Pet",
      confirmAmt: "Confirm {amt} a month",
      amountError: "Enter an amount between $1 and $500.", saveError: "The sponsorship could not be saved. Please try again.", saving: "Saving…",
      savedTitle: "Saved sponsorships", savedIntro: "Read from the test database. The balance is the sum of these amounts.", savedNone: "No sponsorships saved for this shelter yet.", savedError: "Sponsorships could not be read right now.", sponsorCol: "Sponsor", anonymous: "Anonymous", loading: "Loading…",
      tableAdopt: "Adoption", adoptBtn: "Mark adopted", adoptConfirm: "Confirm adoption", adoptError: "The adoption could not be saved.", tsWait: "The anti-bot check has not finished yet. Wait a second and try again.", tsLabel: "Anti-bot check (Cloudflare Turnstile)",
      adoptedOk: "{name} was adopted and left the list.", movedOk: "{n} sponsorship(s) moved to {to}, the highest-risk pet at this shelter, and the sponsor was notified (simulated notice).",
      movedFromShort: "before: {from}, adopted", movedNotice: "Sponsor notice (simulated): {from} was adopted. This sponsorship moved to {to}, the highest-risk pet at the same shelter.",
      nextTitle: "What happens now",
      next1: "The shelter gets your support every month.",
      next2: "When there is news about {name}, we let you know.",
      next3: "If {name} is adopted, the support moves to the most urgent pet at the same shelter.",
      tabAdd: "Add a pet",
      tabMine: "My pets ({n})",
      tabWidget: "Widget for my website",
      grp1: "Who they are",
      grp2: "What they look like",
      grp3: "Health and care",
      grp4: "The listing",
      nameHint: "This is how sponsors will know them.",
      qtyHint: "More than 1 if the listing is for a litter or a group.",
      photosHint: "How many photos the listing will have.",
      feeHint: "0 if adoption is free.",
      descHint: "Say what they are like. A fuller description helps.",
      nameError: "Enter the pet's name.",
      publishBtn: "Publish to the sponsor list",
      previewTitle: "How it will look",
      previewHelps: "To get adopted sooner",
      addedOk: "{name} is now on the sponsor list. It is saved in this browser only.",
      seeAnimal: "See {name}",
      mineTitle: "Your pets",
      mineIntro: "From most to least urgent.",
      tableAction: "Profile",
      widgetSteps: "Pick the shelter and language, copy the code and paste it into your website.",
      notFound: "Page not found.", lang: "PT",
      footMine: "My sponsorships",
      emailLabel: "Email", emailHint: "Optional. To get a private link to your history, which opens on any phone or computer. We do not store your email.",
      emailError: "This email does not look valid.",
      mineHistTitle: "My sponsorships", mineHistIntro: "No account and no password: this browser keeps the receipts of the sponsorships you made here.",
      mineHistNone: "You have not sponsored anyone in this browser yet.", mineHistOther: "Sponsored on another phone or computer? Open the private link we sent to your email.",
      mineHistLocal: "Saved in this browser only. If you clear the browser data, the list goes away, but the receipts stay saved.",
      mineHistTotal: "{n} sponsorship(s), {amt} a month in total",
      histTitle: "Your history", histIntro: "This private link shows the sponsorships made with your email. Do not share it.",
      histNone: "There are no sponsorships for this link.", histBad: "This link is not valid. Check that you copied the whole address from the email.",
      histSaved: "They were also saved in this browser, under My sponsorships.", histError: "The history could not be read right now. Try again in a moment.",
      emailSent: "We sent the private link to your history to {email}.",
      emailNotVerified: "We could not send the email to {email}: in this prototype, the email service only sends to confirmed addresses. The receipt was saved in this browser, under My sponsorships.",
      emailLimit: "We already sent several emails to {email} today, so we did not send another. Use the link you already got: it also shows this sponsorship.",
      emailFailed: "We could not send the email to {email}. The receipt was saved in this browser, under My sponsorships.",
      seeMine: "See my sponsorships",
      colors: { 1: "Black", 2: "Brown", 3: "Golden", 4: "Yellow", 5: "Cream", 6: "Grey", 7: "White" },
      breeds: { 307: "Mixed breed", 179: "Poodle", 266: "Domestic short hair", 265: "Domestic medium hair", 264: "Domestic long hair", 299: "Tabby" }
    }
  };

  var lang = (function () {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "pt" || q === "en") return q;
    try { var s = localStorage.getItem("pr_lang"); if (s === "pt" || s === "en") return s; } catch (e) {}
    return (navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  })();

  function t(key, vars) {
    var s = (T[lang] && T[lang][key]) != null ? T[lang][key] : T.en[key];
    if (s == null) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function setLang(l) { lang = l; try { localStorage.setItem("pr_lang", l); } catch (e) {} }
  function getLang() { return lang; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- Storage (this browser only, until week 6 moves it to D1) ----------
  function load(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

  // ---------- Model ----------
  function model() { return root.PadrinhoModel || root.PadrinhoDemoModel; }
  function isDemo() { return !root.PadrinhoModel; }
  function risk(form) {
    var r = model().predict(form).risk;
    return isFinite(r) ? Math.min(1, Math.max(0, r)) : 0;
  }
  function level(p) { return p >= 0.45 ? "high" : p >= 0.28 ? "mid" : "low"; }
  function pct(p) { return Math.round(100 * p) + "%"; }

  // What-if explanations: change one field at a time and compare (works with any model).
  function explain(form) {
    var base = risk(form);
    function alt(changes) { var f = Object.assign({}, form, changes); return risk(f); }
    var helps = [], fixed = [];
    var photos = Number(form.PhotoAmt) || 0;
    if (photos < 5) helps.push({ label: t("wPhotos", { n: 5, m: photos }), p: alt({ PhotoAmt: 5 }) });
    var words = String(form.Description || "").trim() ? String(form.Description).trim().split(/\s+/).length : 0;
    if (words < 40) helps.push({ label: t("wDesc"), p: alt({ Description: (form.Description || "") + " " + Array(41).join("friendly ") }) });
    if (Number(form.Vaccinated) !== 1) helps.push({ label: t("wVacc"), p: alt({ Vaccinated: 1 }) });
    if (Number(form.Dewormed) !== 1) helps.push({ label: t("wDeworm"), p: alt({ Dewormed: 1 }) });
    if (Number(form.Sterilized) !== 1) helps.push({ label: t("wSteril"), p: alt({ Sterilized: 1 }) });
    if (Number(form.Fee) > 0) helps.push({ label: t("wFee"), p: alt({ Fee: 0 }) });
    helps = helps.map(function (h) { h.d = h.p - base; return h; })
      .filter(function (h) { return h.d <= -0.01; })
      .sort(function (a, b) { return a.d - b.d; }).slice(0, 4);
    var age = Number(form.Age) || 0;
    if (age > 2) fixed.push({ label: t("wAge", { a: ageText(age) }), d: base - alt({ Age: 2 }) });
    var qty = Number(form.Quantity) || 1;
    if (qty > 1) fixed.push({ label: t("wQty", { n: qty }), d: base - alt({ Quantity: 1 }) });
    var isDog = Number(form.Type) === 1;
    fixed.push({ label: t("wType", { t: (isDog ? t("dog") : t("cat")).toLowerCase(), o: (isDog ? t("cat") : t("dog")).toLowerCase() }),
                 d: base - alt({ Type: isDog ? 2 : 1, Breed1: isDog ? 266 : 307 }) });
    fixed = fixed.filter(function (f) { return Math.abs(f.d) >= 0.01; }).sort(function (a, b) { return b.d - a.d; });
    return { base: base, helps: helps, fixed: fixed };
  }

  // ---------- Words for the form codes ----------
  function ageText(m) {
    m = Number(m) || 0;
    if (m < 12) return m === 1 ? t("ageM1") : t("ageM", { n: m });
    var y = Math.round(m / 12);
    return y === 1 ? t("ageY1") : t("ageY", { n: y });
  }
  function yesNo(v) { return { 1: t("yes"), 2: t("no"), 3: t("notSure") }[v] || "-"; }
  function sexText(v) { return { 1: t("male"), 2: t("female"), 3: t("mixed") }[v] || "-"; }
  function sizeText(v) { return { 1: t("small"), 2: t("medium"), 3: t("large"), 4: t("xlarge") }[v] || "-"; }
  function furText(v) { return { 1: t("short"), 2: t("mediumFur"), 3: t("long") }[v] || "-"; }
  function healthText(v) { return { 1: t("healthy"), 2: t("minor"), 3: t("serious") }[v] || "-"; }
  function breedText(v) { return (T[lang].breeds[v]) || "-"; }
  function colorText(v) { return (T[lang].colors[v]) || "-"; }
  function money(v) { return "$" + Number(v).toFixed(0); }

  // ---------- Photos (illustrative, Unsplash) and drawn portraits for new animals ----------
  var FUR = { 0: "#c9b8a3", 1: "#2f2b28", 2: "#8a5a3c", 3: "#d4a03f", 4: "#e6c25f", 5: "#eedcbc", 6: "#9b9a96", 7: "#f6f2ea" };
  var BG = ["#f6e3cf", "#dfeee6", "#f3dede", "#e4e6f3", "#f1ecd3", "#e2efe9"];
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r * k); g = Math.round(g * k); b = Math.round(b * k);
    return "#" + ((1 << 24) + (Math.min(255, r) << 16) + (Math.min(255, g) << 8) + Math.min(255, b)).toString(16).slice(1);
  }
  function portrait(a, size) {
    if (a.photo && /^a\d\d$/.test(a.id)) return photo(a, size);
    return drawing(a, size);
  }
  function photo(a, size) {
    var f = a.form, px = size || 200, small = px <= 220;
    var src = BASE_URL + "fotos/" + a.id + (small ? "-p" : "") + ".webp";
    var s = '<span class="pet-photo" style="width:' + px + 'px">' +
      '<img src="' + src + '" width="' + px + '" height="' + px + '" alt="' + esc(t("photoOf").replace("{n}", f.Name)) +
      '" loading="lazy" decoding="async">';
    if (Number(f.Quantity) > 1) s += '<b class="qty">×' + Number(f.Quantity) + '</b>';
    return s + '</span>';
  }
  function photoCredit(a) {
    if (!a.photo) return "";
    return '<p class="photo-credit">' + esc(t("photoCredit")) + ' <a href="' + esc(a.photo.url) +
      '" target="_blank" rel="noopener">@' + esc(a.photo.by) + ' / Unsplash</a></p>';
  }
  function drawing(a, size) {
    var f = a.form, isDog = Number(f.Type) === 1, h = hash(a.id + f.Name);
    var fur = FUR[f.Color1] || FUR[0], patch = FUR[f.Color2] || null;
    var dark = shade(fur, 0.72), eye = "#1d1a18", bg = BG[h % BG.length];
    var light = f.Color1 === 1 ? "#5a524c" : shade(fur, 1.12);
    var look = a.look || {};
    var s = '<svg viewBox="0 0 200 200" width="' + (size || 200) + '" height="' + (size || 200) +
      '" role="img" aria-label="' + esc(f.Name) + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="200" height="200" rx="28" fill="' + bg + '"/>';
    if (isDog) {
      if (look.earsUp) {
        s += '<path d="M48 78 L58 26 L92 62 Z" fill="' + dark + '"/><path d="M152 78 L142 26 L108 62 Z" fill="' + dark + '"/>';
      } else {
        s += '<ellipse cx="46" cy="96" rx="20" ry="40" fill="' + dark + '" transform="rotate(18 46 96)"/>';
        s += '<ellipse cx="154" cy="96" rx="20" ry="40" fill="' + dark + '" transform="rotate(-18 154 96)"/>';
      }
      s += '<ellipse cx="100" cy="104" rx="56" ry="58" fill="' + fur + '"/>';
      if (patch && look.spots) s += '<ellipse cx="76" cy="86" rx="20" ry="17" fill="' + patch + '" opacity=".9"/>';
      s += '<ellipse cx="100" cy="134" rx="32" ry="24" fill="' + light + '"/>';
      s += '<circle cx="80" cy="98" r="7" fill="' + eye + '"/><circle cx="120" cy="98" r="7" fill="' + eye + '"/>';
      s += '<circle cx="82" cy="96" r="2" fill="#fff"/><circle cx="122" cy="96" r="2" fill="#fff"/>';
      s += '<ellipse cx="100" cy="124" rx="11" ry="8" fill="' + eye + '"/>';
      s += '<path d="M100 132 Q100 142 90 144 M100 132 Q100 142 110 144" stroke="' + eye + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    } else {
      s += '<path d="M50 92 L56 34 L94 64 Z" fill="' + fur + '"/><path d="M150 92 L144 34 L106 64 Z" fill="' + fur + '"/>';
      s += '<path d="M60 80 L63 48 L84 66 Z" fill="#f2b8b0"/><path d="M140 80 L137 48 L116 66 Z" fill="#f2b8b0"/>';
      s += '<ellipse cx="100" cy="110" rx="58" ry="52" fill="' + fur + '"/>';
      if (patch && look.spots) s += '<path d="M70 70 Q100 58 130 70 Q118 86 100 84 Q82 86 70 70 Z" fill="' + patch + '"/>';
      if (Number(f.Breed1) === 299) s += '<path d="M86 64 L90 80 M100 60 L100 80 M114 64 L110 80" stroke="' + dark + '" stroke-width="4" stroke-linecap="round"/>';
      s += '<ellipse cx="78" cy="104" rx="8" ry="10" fill="#7a9a3a"/><ellipse cx="122" cy="104" rx="8" ry="10" fill="#7a9a3a"/>';
      s += '<ellipse cx="78" cy="104" rx="3" ry="8" fill="' + eye + '"/><ellipse cx="122" cy="104" rx="3" ry="8" fill="' + eye + '"/>';
      s += '<path d="M94 122 L106 122 L100 129 Z" fill="#e48c8c"/>';
      s += '<path d="M100 129 Q100 137 92 138 M100 129 Q100 137 108 138" stroke="' + eye + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      s += '<path d="M40 118 L78 124 M40 132 L78 130 M160 118 L122 124 M160 132 L122 130" stroke="' + eye + '" stroke-width="1.6" opacity=".55"/>';
    }
    if (Number(f.Quantity) > 1) {
      s += '<circle cx="168" cy="32" r="18" fill="#0E7490"/><text x="168" y="38" text-anchor="middle" font-size="16" font-family="sans-serif" font-weight="700" fill="#fff">×' +
        Number(f.Quantity) + '</text>';
    }
    return s + '</svg>';
  }

  // ---------- Icons (Lucide, MIT) ----------
  var ICONS = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    down: '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    bowl: '<path d="M2 12h20"/><path d="M20 12a8 8 0 0 1-16 0"/><path d="M8 7c0-1 1-2 1-3M12 7c0-1 1-2 1-3M16 7c0-1 1-2 1-3"/>',
    syringe: '<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
    stetho: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'
  };
  function icon(name, size) {
    return '<svg class="ic" viewBox="0 0 24 24" width="' + (size || 20) + '" height="' + (size || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + '</svg>';
  }

  var LOGO = '<svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#0E7490"/>' +
    '<path d="M24 37c-6 0-10-3.4-10-7.2 0-3.6 4.4-6.8 10-6.8s10 3.2 10 6.8C34 33.6 30 37 24 37z" fill="#ffffff"/>' +
    '<circle cx="14.5" cy="17.5" r="3.6" fill="#ffffff"/><circle cx="21" cy="12.5" r="3.6" fill="#ffffff"/>' +
    '<circle cx="27" cy="12.5" r="3.6" fill="#ffffff"/><circle cx="33.5" cy="17.5" r="3.6" fill="#ffffff"/>' +
    '<path d="M38 8 a20 20 0 0 1 4 9" stroke="#FDBA74" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>';

  // ---------- Data ----------
  var cache = null;
  function base() {
    var s = document.currentScript || document.querySelector('script[src*="core.js"]');
    return s ? s.src.replace(/js\/core\.js.*$/, "") : "/";
  }
  var BASE_URL = base();
  function loadData() {
    if (cache) return Promise.resolve(cache);
    return Promise.all([
      fetch(BASE_URL + "data/animais.json").then(function (r) { return r.json(); }),
      fetch(BASE_URL + "data/abrigos.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      var animals = res[0].concat(load("pr_added", []));
      animals.forEach(function (a) { a.risk = risk(a.form); });
      animals.sort(function (x, y) { return y.risk - x.risk; });
      // Only shelters approved by hand ("aprovado": true) appear on the site (week 7).
      var shelters = res[1].filter(function (x) { return x.aprovado === true; });
      var ok = shelters.map(function (x) { return x.id; });
      animals = animals.filter(function (a) { return ok.indexOf(a.shelter) >= 0; });
      cache = { animals: animals, shelters: shelters };
      return cache;
    });
  }
  function resetCache() { cache = null; }
  // Optional trained model: /model.js (week 5). If it is missing, the demo model stays.
  function loadModel() {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = BASE_URL + "model.js";
      var done = false;
      function fin(v) { if (!done) { done = true; resolve(v && !!root.PadrinhoModel); } }
      s.onload = function () { fin(true); };
      s.onerror = function () { fin(false); };
      setTimeout(function () { fin(false); }, 3000);
      document.head.appendChild(s);
    });
  }

  // Sponsorships live in the D1 database behind /api (week 6). This is the last copy read from it.
  var SP = { itens: [], porAbrigo: {}, porAnimal: {}, adoptados: [], ok: false };
  function loadSponsorships() {
    return fetch(BASE_URL + "api/apadrinhamentos", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { SP = { itens: d.itens || [], porAbrigo: d.porAbrigo || {}, porAnimal: d.porAnimal || {}, adoptados: d.adoptados || [], ok: true }; return SP; })
      .catch(function (e) { SP.ok = false; console.error(e); return SP; });
  }
  function sponsorships() { return SP.itens; }
  function sponsorsOk() { return SP.ok; }
  function sponsorCount(animalId) { return SP.porAnimal[animalId] || 0; }
  function shelterTotals(shelterId) { return SP.porAbrigo[shelterId] || { n: 0, total: 0 }; }
  // POSTs carry a Cloudflare Turnstile token; the Worker checks it and limits requests per IP (week 7).
  function post(path, body, token) {
    return fetch(BASE_URL + path, { method: "POST", headers: { "content-type": "application/json", "cf-turnstile-response": token || "" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.erro || String(r.status)); e.status = r.status; throw e; } return d; }); });
  }
  function createSponsorship(body, token) { return post("api/apadrinhamentos", body, token); }

  // ---------- Turnstile (anti-bot) ----------
  var TS_SITEKEY = "0x4AAAAAAG6X8t8QhAvW-fLg", tsLoad = null;
  function loadTurnstile() {
    if (root.turnstile) return Promise.resolve(root.turnstile);
    if (tsLoad) return tsLoad;
    tsLoad = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true; s.onload = function () { resolve(root.turnstile); }; s.onerror = function () { tsLoad = null; reject(new Error("turnstile")); };
      document.head.appendChild(s);
    });
    return tsLoad;
  }
  // Renders a widget in el. get() resolves with a fresh token (waits up to 8 s); reset() after each use.
  function mountTurnstile(el, action) {
    var token = "", id = null, waiters = [];
    function give(v) { token = v || ""; if (token) { waiters.forEach(function (f) { f(token); }); waiters = []; } }
    loadTurnstile().then(function (ts) {
      if (!document.body.contains(el)) return;
      id = ts.render(el, { sitekey: TS_SITEKEY, action: action, language: lang === "pt" ? "pt-br" : "en",
        callback: give, "expired-callback": function () { token = ""; ts.reset(id); }, "error-callback": function () { token = ""; } });
    }).catch(function (e) { console.error(e); });
    return {
      get: function () {
        if (token) return Promise.resolve(token);
        return new Promise(function (resolve) { waiters.push(resolve); setTimeout(function () { resolve(token); }, 8000); });
      },
      reset: function () { token = ""; if (id != null && root.turnstile) root.turnstile.reset(id); }
    };
  }
  function isAdopted(animalId) { return SP.adoptados.indexOf(animalId) >= 0; }
  function adopt(body, token) { return post("api/adopcoes", body, token); }
  // History without an account: receipts kept in this browser, plus a private link sent by email.
  var MINE_KEY = "pr_recibos";
  function mine() { var l = load(MINE_KEY, []); return Array.isArray(l) ? l : []; }
  function remember(r) {
    if (!r || !r.id) return;
    var l = mine().filter(function (x) { return x && x.id !== r.id; });
    l.unshift({ id: r.id, animalId: r.animalId, abrigoId: r.abrigoId, animalNome: r.animalNome, amount: r.amount, name: r.name || "", at: r.at,
      movedFrom: r.movedFrom || null, movedAt: r.movedAt || null });
    l.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
    save(MINE_KEY, l.slice(0, 100));
  }
  function getReceipts(ids) {
    if (!ids.length) return Promise.resolve([]);
    return fetch(BASE_URL + "api/recibos?ids=" + encodeURIComponent(ids.slice(0, 100).join(",")), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { return d.itens || []; });
  }
  function getHistory(key) {
    return fetch(BASE_URL + "api/historico", { cache: "no-store", headers: { "x-chave": key } })
      .then(function (r) { if (r.status === 400) { var e = new Error("bad"); e.status = 400; throw e; } if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { return d.itens || []; });
  }
  function getSponsorship(id) {
    return fetch(BASE_URL + "api/apadrinhamentos/" + encodeURIComponent(id), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  root.PR = {
    t: t, setLang: setLang, getLang: getLang, esc: esc, load: load, save: save,
    risk: risk, level: level, pct: pct, explain: explain, isDemo: isDemo,
    ageText: ageText, yesNo: yesNo, sexText: sexText, sizeText: sizeText, furText: furText, healthText: healthText,
    breedText: breedText, colorText: colorText, money: money, portrait: portrait, photoCredit: photoCredit, LOGO: LOGO, icon: icon,
    loadData: loadData, resetCache: resetCache, loadModel: loadModel, sponsorships: sponsorships, sponsorCount: sponsorCount,
    loadSponsorships: loadSponsorships, sponsorsOk: sponsorsOk, shelterTotals: shelterTotals,
    createSponsorship: createSponsorship, getSponsorship: getSponsorship,
    mine: mine, remember: remember, getReceipts: getReceipts, getHistory: getHistory, isAdopted: isAdopted, adopt: adopt, mountTurnstile: mountTurnstile,
    BASE_URL: BASE_URL
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
