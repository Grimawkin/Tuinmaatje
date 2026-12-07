// Startbibliotheek: verzorgingskaarten voor veelvoorkomende planten in een Nederlandse tuin.
// Maanden: 1 = januari ... 12 = december. Richtlijnen; weer en plek kunnen een maand verschuiven.
window.TUIN_BIBLIOTHEEK = [
  // ---------- Siertuin ----------
  { naam: "Hortensia 'Annabelle'", latijn: "Hydrangea arborescens", soort: "sier",
    licht: "halfschaduw", water: "veel", voeding: "Hortensia- of heestermest in april en juni",
    grond: "vochtig, humusrijk", winterhard: "ja", hoogte: "1–1,5 m", bloei: [6,7,8,9], giftigKat: "ja",
    notities: "Bloeit op nieuw hout, dus flink terugsnoeien mag.",
    taken: [
      { titel: "Terugsnoeien tot 20–30 cm", maanden: [3], uitleg: "Bloeit op nieuw hout: hoe korter, hoe grotere bloemen (maar slappere takken)." },
      { titel: "Bemesten", maanden: [4,6], uitleg: "Handje hortensia- of heestermest rond de voet." },
      { titel: "Water geven bij droogte", maanden: [6,7,8], uitleg: "Hangende bladeren = dorst.", elkeMaand: true } ] },
  { naam: "Boerenhortensia", latijn: "Hydrangea macrophylla", soort: "sier",
    licht: "halfschaduw", water: "veel", voeding: "Hortensiamest in april en juni",
    grond: "vochtig, licht zuur (blauw) of kalkrijker (roze)", winterhard: "ja (knoppen vorstgevoelig)", hoogte: "1–1,5 m", bloei: [7,8,9], giftigKat: "ja",
    notities: "Bloeit op oud hout. Oude bloemen in de winter laten staan als vorstbescherming.",
    taken: [
      { titel: "Uitgebloeide bloemen wegknippen", maanden: [4], uitleg: "Knip net boven het eerste paar dikke knoppen. Niet dieper snoeien, anders geen bloemen." },
      { titel: "Bemesten", maanden: [4,6], uitleg: "Hortensiamest." },
      { titel: "Water geven bij droogte", maanden: [6,7,8], uitleg: "", elkeMaand: true } ] },
  { naam: "Roos (struik/border)", latijn: "Rosa", soort: "sier",
    licht: "zon", water: "matig", voeding: "Rozenmest in maart/april en na de eerste bloei (juni)",
    grond: "voedzaam, goed doorlatend", winterhard: "ja", hoogte: "0,5–1,2 m", bloei: [6,7,8,9], giftigKat: "nee",
    notities: "Vuistregel: snoeien als de forsythia bloeit.",
    taken: [
      { titel: "Snoeien", maanden: [3], uitleg: "Terug tot 3–5 ogen, dood en kruisend hout eruit." },
      { titel: "Bemesten", maanden: [4,6], uitleg: "Rozenmest." },
      { titel: "Uitgebloeide bloemen verwijderen", maanden: [6,7,8,9], uitleg: "Geeft een tweede bloei.", elkeMaand: true } ] },
  { naam: "Lavendel", latijn: "Lavandula angustifolia", soort: "sier",
    licht: "zon", water: "weinig", voeding: "Nauwelijks; arme grond is prima",
    grond: "droog, goed doorlatend, kalkrijk", winterhard: "ja", hoogte: "40–60 cm", bloei: [7,8], giftigKat: "ja (licht)",
    notities: "Nooit tot in het kale houten deel terugknippen, daar loopt hij niet meer uit.",
    taken: [
      { titel: "Licht in vorm knippen", maanden: [4], uitleg: "Alleen het groene deel." },
      { titel: "Na de bloei 1/3 terugknippen", maanden: [8], uitleg: "Houdt de plant compact." } ] },
  { naam: "Ligusterhaag", latijn: "Ligustrum ovalifolium", soort: "sier",
    licht: "zon tot halfschaduw", water: "matig", voeding: "Haagmest in maart",
    grond: "elke tuingrond", winterhard: "ja", hoogte: "naar keuze", bloei: [6,7], giftigKat: "ja",
    notities: "Controleer voor het knippen op broedende vogels.",
    taken: [
      { titel: "Bemesten", maanden: [3], uitleg: "" },
      { titel: "Haag knippen", maanden: [6,9], uitleg: "Eerst controleren op vogelnesten." } ] },
  { naam: "Beukenhaag", latijn: "Fagus sylvatica", soort: "sier",
    licht: "zon tot halfschaduw", water: "matig", voeding: "Haagmest in maart",
    grond: "goed doorlatend", winterhard: "ja", hoogte: "naar keuze", bloei: [], giftigKat: "onbekend",
    notities: "Houdt bruin blad vast in de winter als je in augustus knipt.",
    taken: [
      { titel: "Bemesten", maanden: [3], uitleg: "" },
      { titel: "Haag knippen", maanden: [6,8], uitleg: "Knip in augustus voor bruin winterblad. Eerst controleren op vogelnesten." } ] },
  { naam: "Rododendron", latijn: "Rhododendron", soort: "sier",
    licht: "halfschaduw", water: "veel (regenwater)", voeding: "Rhododendronmest in maart en juni",
    grond: "zuur, humusrijk", winterhard: "ja", hoogte: "1–2 m", bloei: [4,5,6], giftigKat: "ja",
    notities: "Liever regenwater dan kalkrijk kraanwater.",
    taken: [
      { titel: "Bemesten", maanden: [3,6], uitleg: "Rhododendronmest (zuur)." },
      { titel: "Uitgebloeide trossen uitbreken", maanden: [6], uitleg: "Voorzichtig, de nieuwe knoppen zitten er vlak onder." },
      { titel: "Water geven bij droogte", maanden: [7,8], uitleg: "", elkeMaand: true } ] },
  { naam: "Siergras (prachtriet)", latijn: "Miscanthus sinensis", soort: "sier",
    licht: "zon", water: "matig", voeding: "Beetje compost in april",
    grond: "elke tuingrond", winterhard: "ja", hoogte: "1–2 m", bloei: [8,9,10], giftigKat: "onbekend",
    notities: "In de winter laten staan: mooi met rijp en goed voor insecten.",
    taken: [
      { titel: "Terugknippen tot 10 cm", maanden: [3], uitleg: "Voordat de nieuwe scheuten komen." },
      { titel: "Compost geven", maanden: [4], uitleg: "" } ] },
  { naam: "Clematis (zomerbloeier, snoeigroep 3)", latijn: "Clematis", soort: "sier",
    licht: "kop in de zon, voet in de schaduw", water: "matig tot veel", voeding: "Clematis- of rozenmest in april en juni",
    grond: "vochtig, voedzaam", winterhard: "ja", hoogte: "2–4 m", bloei: [6,7,8,9], giftigKat: "ja",
    notities: "Check je snoeigroep: groep 1 (voorjaarsbloeiers) snoei je juist na de bloei.",
    taken: [
      { titel: "Terugsnoeien tot 30 cm", maanden: [2,3], uitleg: "Alleen voor snoeigroep 3." },
      { titel: "Bemesten", maanden: [4,6], uitleg: "" } ] },
  { naam: "Vlinderstruik", latijn: "Buddleja davidii", soort: "sier",
    licht: "zon", water: "weinig tot matig", voeding: "Beetje compost in het voorjaar",
    grond: "goed doorlatend", winterhard: "ja", hoogte: "2–3 m", bloei: [7,8,9], giftigKat: "onbekend",
    notities: "Uitgebloeide pluimen wegknippen voorkomt uitzaaien.",
    taken: [
      { titel: "Flink terugsnoeien tot 30–50 cm", maanden: [3,4], uitleg: "" },
      { titel: "Uitgebloeide pluimen wegknippen", maanden: [8,9], uitleg: "" } ] },
  { naam: "Pioen (vaste plant)", latijn: "Paeonia lactiflora", soort: "sier",
    licht: "zon", water: "matig", voeding: "Organische mest in maart",
    grond: "voedzaam, niet te nat", winterhard: "ja", hoogte: "60–90 cm", bloei: [5,6], giftigKat: "ja",
    notities: "Niet verplanten als het niet hoeft; hij heeft er jaren last van.",
    taken: [
      { titel: "Bemesten", maanden: [3], uitleg: "" },
      { titel: "Steunen voor de bloei", maanden: [5], uitleg: "Zware bloemen vallen anders om." },
      { titel: "Blad afknippen", maanden: [10,11], uitleg: "Tegen schimmel." } ] },
  { naam: "Hosta (hartlelie)", latijn: "Hosta", soort: "sier",
    licht: "halfschaduw tot schaduw", water: "veel", voeding: "Organische mest in april",
    grond: "vochtig, humusrijk", winterhard: "ja", hoogte: "30–80 cm", bloei: [7,8], giftigKat: "ja",
    notities: "Slakkenlievelingetje.",
    taken: [
      { titel: "Bemesten", maanden: [4], uitleg: "" },
      { titel: "Slakken in de gaten houden", maanden: [4,5,6], uitleg: "", elkeMaand: true },
      { titel: "Afgestorven blad opruimen", maanden: [11], uitleg: "" } ] },
  { naam: "Bloembollen (tulp/narcis)", latijn: "Tulipa / Narcissus", soort: "sier",
    licht: "zon tot halfschaduw", water: "weinig", voeding: "Niet nodig",
    grond: "goed doorlatend", winterhard: "ja", hoogte: "20–50 cm", bloei: [3,4,5], giftigKat: "ja",
    notities: "Blad laten afsterven, daar haalt de bol zijn energie voor volgend jaar uit.",
    taken: [
      { titel: "Bollen planten", maanden: [10,11], uitleg: "Twee à drie keer zo diep als de bol hoog is." },
      { titel: "Uitgebloeide bloemen afknippen (blad laten staan)", maanden: [5], uitleg: "" } ] },
  { naam: "Appelboom", latijn: "Malus domestica", soort: "sier",
    licht: "zon", water: "matig", voeding: "Organische mest in maart",
    grond: "voedzaam, goed doorlatend", winterhard: "ja", hoogte: "2–5 m", bloei: [4,5], giftigKat: "ja (blad, pitten)",
    notities: "",
    taken: [
      { titel: "Wintersnoei", maanden: [1,2], uitleg: "Bij vorstvrij weer. Dood, zieke en kruisende takken eruit." },
      { titel: "Bemesten", maanden: [3], uitleg: "" },
      { titel: "Vruchten dunnen", maanden: [6], uitleg: "Na de natuurlijke junirui: 1–2 appels per tros." },
      { titel: "Oogsten", maanden: [9,10], uitleg: "", elkeMaand: true } ] },

  // ---------- Kas ----------
  { naam: "Tomaat", latijn: "Solanum lycopersicum", soort: "kas",
    licht: "zon", water: "veel, regelmatig", voeding: "Tomatenmest elke 1–2 weken vanaf de eerste tros",
    grond: "voedzaam", winterhard: "nee", hoogte: "1,5–2 m", bloei: [6,7,8], giftigKat: "ja (blad, stengel)",
    notities: "Onregelmatig water geven geeft neusrot.",
    taken: [
      { titel: "Zaaien (binnen)", maanden: [3], uitleg: "Op 20 °C." },
      { titel: "Verspenen", maanden: [4], uitleg: "" },
      { titel: "Uitplanten in de kas", maanden: [5], uitleg: "Als de nachten niet meer onder 10 °C komen." },
      { titel: "Dieven (zijscheuten uitbreken)", herhaling: "week", vanaf: "2026-06-01", tot: "2026-09-30", elkJaar: true, uitleg: "" },
      { titel: "Bijmesten", maanden: [6,7,8,9], uitleg: "", elkeMaand: true },
      { titel: "Oogsten", maanden: [7,8,9,10], uitleg: "", elkeMaand: true } ] },
  { naam: "Komkommer", latijn: "Cucumis sativus", soort: "kas",
    licht: "zon", water: "veel", voeding: "Bijmesten vanaf de eerste vruchten",
    grond: "voedzaam, humusrijk", winterhard: "nee", hoogte: "klimmend", bloei: [6,7,8], giftigKat: "nee",
    notities: "",
    taken: [
      { titel: "Zaaien (binnen)", maanden: [4], uitleg: "" },
      { titel: "Uitplanten in de kas", maanden: [5], uitleg: "" },
      { titel: "Bijmesten", maanden: [6,7,8], uitleg: "", elkeMaand: true },
      { titel: "Oogsten", maanden: [7,8,9], uitleg: "", elkeMaand: true } ] },
  { naam: "Paprika", latijn: "Capsicum annuum", soort: "kas",
    licht: "zon", water: "matig, regelmatig", voeding: "Tomatenmest vanaf de bloei",
    grond: "voedzaam", winterhard: "nee", hoogte: "50–80 cm", bloei: [6,7], giftigKat: "nee",
    notities: "Heeft een lange teelt nodig: vroeg zaaien.",
    taken: [
      { titel: "Zaaien (binnen)", maanden: [2,3], uitleg: "Op 22–25 °C." },
      { titel: "Uitplanten in de kas", maanden: [5], uitleg: "" },
      { titel: "Bijmesten", maanden: [6,7,8], uitleg: "", elkeMaand: true },
      { titel: "Oogsten", maanden: [8,9,10], uitleg: "", elkeMaand: true } ] },
  { naam: "Sla", latijn: "Lactuca sativa", soort: "kas",
    licht: "zon tot halfschaduw", water: "regelmatig", voeding: "Weinig nodig",
    grond: "humusrijk", winterhard: "deels", hoogte: "20 cm", bloei: [], giftigKat: "nee",
    notities: "Om de 3 weken een beetje zaaien geeft een doorlopende oogst.",
    taken: [
      { titel: "Zaaien", maanden: [3,4,5,6,7,8], uitleg: "Kleine hoeveelheden, om de paar weken.", elkeMaand: true },
      { titel: "Oogsten", maanden: [5,6,7,8,9,10], uitleg: "", elkeMaand: true } ] },
  { naam: "Basilicum", latijn: "Ocimum basilicum", soort: "kas",
    licht: "zon", water: "matig (niet over het blad)", voeding: "Beetje vloeibare mest in de zomer",
    grond: "goed doorlatend", winterhard: "nee", hoogte: "30 cm", bloei: [], giftigKat: "nee",
    notities: "Toppen eruit knijpen maakt hem bossiger.",
    taken: [
      { titel: "Zaaien (binnen)", maanden: [4], uitleg: "" },
      { titel: "Toppen en oogsten", maanden: [6,7,8,9], uitleg: "", elkeMaand: true } ] },
  { naam: "Aardbei", latijn: "Fragaria × ananassa", soort: "kas",
    licht: "zon", water: "regelmatig", voeding: "Bemesten in maart en na de oogst",
    grond: "humusrijk", winterhard: "ja", hoogte: "20 cm", bloei: [4,5], giftigKat: "nee",
    notities: "Planten na 3 jaar vervangen.",
    taken: [
      { titel: "Bemesten", maanden: [3,8], uitleg: "" },
      { titel: "Stro of mat onder de planten", maanden: [5], uitleg: "Houdt de vruchten schoon." },
      { titel: "Oogsten", maanden: [6,7], uitleg: "", elkeMaand: true },
      { titel: "Uitlopers verwijderen", maanden: [7,8], uitleg: "Of opkweken als nieuwe planten." } ] }
];

// Algemene tuintaken die bij de eerste start worden aangemaakt (los te bewerken of te verwijderen).
window.TUIN_STANDAARDTAKEN = [
  { id: "seed-taak-beregening-uit", titel: "Beregening winterklaar: pomp aftappen, sensoren uit de grond", maanden: [10], zone: "", uitleg: "Winterstop van 1 oktober tot 1 mei." },
  { id: "seed-taak-beregening-aan", titel: "Beregening opstarten: sensoren terug, pomp aan", maanden: [5], zone: "", uitleg: "Na 1 mei." },
  { id: "seed-taak-gazon-maaien", titel: "Eerste maaibeurt gazon (hoog afstellen)", maanden: [3,4], zone: "", uitleg: "" },
  { id: "seed-taak-gazon-verticuteren", titel: "Gazon verticuteren", maanden: [4], zone: "", uitleg: "Bij voorkeur bij vochtige grond, daarna bemesten." },
  { id: "seed-taak-gazon-bemesten", titel: "Gazon bemesten", maanden: [4,9], zone: "", uitleg: "" },
  { id: "seed-taak-bladeren", titel: "Bladeren ruimen (van gazon en paden)", maanden: [10,11], zone: "", uitleg: "In borders mag blad blijven liggen." },
  { id: "seed-taak-kuipplanten", titel: "Vorstgevoelige kuipplanten naar binnen", maanden: [10,11], zone: "", uitleg: "" },
  { id: "seed-taak-kas-schoon", titel: "Kas schoonmaken en ontsmetten", maanden: [2], zone: "seed-zone-kas", uitleg: "Voor het nieuwe seizoen." },
  { id: "seed-taak-kas-opruimen", titel: "Kas leeghalen en opruimen", maanden: [10], zone: "seed-zone-kas", uitleg: "" },
  { id: "seed-taak-gereedschap", titel: "Gereedschap schoonmaken en tuinslang binnen", maanden: [11], zone: "", uitleg: "" }
];

window.TUIN_STANDAARDZONES = [
  { id: "seed-zone-terras",        naam: "Terras",        type: "tuin", zon: "halfschaduw", notitie: "", volgorde: 1 },
  { id: "seed-zone-achtertuin",    naam: "Achtertuin",    type: "tuin", zon: "halfschaduw", notitie: "", volgorde: 2 },
  { id: "seed-zone-zijtuin",       naam: "Zijtuin",       type: "tuin", zon: "schaduw", notitie: "", volgorde: 3 },
  { id: "seed-zone-voortuin",      naam: "Voortuin",      type: "tuin", zon: "zon", notitie: "", volgorde: 4 },
  { id: "seed-zone-voortuin-huis", naam: "Voortuin huis", type: "tuin", zon: "zon", notitie: "", volgorde: 5 },
  { id: "seed-zone-kas",           naam: "Kas",           type: "kas",  zon: "zon", notitie: "Later komt er een grotere kas bij.", volgorde: 6 }
];
