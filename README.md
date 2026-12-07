# Tuinmaatje 🌿

Onderhoud van onze tuin en kas: planten met verzorgingskaart, een takenkalender en zones.
Werkt op iPhone, iPad, Mac en elke laptop, ook zonder internet (achter in de tuin).

## Wat zit er in versie 1

- **Te doen**: de taken van deze maand, wat is blijven liggen, en een vooruitblik. Filter per persoon.
- **Kalender**: jaaroverzicht met per maand het aantal taken en wat er bloeit. Tik op een maand voor de lijst.
- **Planten**: zoeken, filteren per zone, toevoegen uit de bibliotheek (20 planten) of via Claude.
- **Weer** (Open-Meteo): 4-daagse verwachting met tips bij nachtvorst, regen, droogte, hitte en storm. De eerste nachtvorst van elke winter komt automatisch in het dagboek, en de app houdt weerrecords bij (warmste dag, koudste nacht, natste dag, hardste windstoot).
- **Dagboek**: notities met datum, zone, plant en foto's. Een plant archiveren (dood, weggehaald, afgeoogst) zet er automatisch een notitie in.
- **Foto's**: per plant een hoofdfoto en een fotologboek. De app verkleint foto's zelf (± 250 KB per foto), dus de gratis Supabase-opslag van 1 GB is goed voor duizenden foto's.
- **Zones**: voortuin, achtertuin, kasje (vrij aan te passen; een tweede kas is gewoon een extra zone).
- **Instellingen**: wie ben jij, personen, koppeling met Supabase, back-up.

### Hoe taken werken
- Taken komen uit de planten (bijv. "Roos: snoeien in maart") plus algemene tuintaken.
- Een taak in aansluitende maanden (bijv. maart + april) is **één klus in die periode**: afvinken in maart telt ook voor april.
- Taken met **elke maand opnieuw** (bijmesten, oogsten) komen elke maand terug.
- **Wekelijkse taken** lopen van een startdatum tot (eventueel) een einddatum, en kunnen elk jaar terugkomen. Je vinkt ze per week af onder *Deze week*.
- Niet gedaan? Dan staat de taak onder **Blijven liggen** (tot twee maanden terug). Of kies **Overslaan dit jaar**.
- Toewijzen aan Rudi, Irene, Mare of Ruurd kan per taak, zonder dat de kinderen een account nodig hebben.

### Een plant laten opzoeken door Claude
1. Plant toevoegen → vul de naam in → *Of: laat Claude het opzoeken* → **Kopieer vraag voor Claude**.
2. Plak de vraag in Claude.
3. Plak het antwoord terug in het vak → **Overnemen** → controleren → **Opslaan**.

## Installeren (eenmalig)

### Stap 1: op GitHub Pages zetten
1. Maak op GitHub een nieuwe repository **Tuinmaatje** (mag openbaar; er staan geen gegevens in, alleen de app).
2. Zet alle bestanden uit deze map erin (of laat Claude dat doen).
3. Settings → Pages → *Deploy from a branch* → `main` / root → Save.
4. Na een minuut staat de app op `https://grimawkin.github.io/Tuinmaatje/`.

Zonder stap 2 werkt de app al, maar dan alleen op het apparaat waarop je hem gebruikt.

### Stap 2: delen met Irene via Supabase (gratis)
1. Maak een account op supabase.com en een **New project** (naam: tuinmaatje, kies een regio in Europa, bewaar het databasewachtwoord).
2. Ga naar **SQL Editor** → *New query*, plak de inhoud van `supabase.sql` en klik **Run**.
3. Ga naar **Authentication → Users → Add user → Create new user**. Maak een gebruiker voor jezelf en een voor Irene (e-mail + wachtwoord, vink *Auto Confirm User* aan).
4. Zet bij **Authentication → Sign In / Providers** de optie *Allow new users to sign up* **uit**. Zo kan niemand anders een account maken.
5. Kopieer bij **Project Settings → API** (of *API Keys*) de **Project URL** en de **anon / publishable key**.
6. Open de app → Instellingen → plak URL en sleutel → *Koppeling opslaan* → inloggen. Irene doet hetzelfde op haar apparaat met haar eigen account.

De publieke sleutel mag in de app staan; de beveiliging zit in de database (alleen ingelogde gebruikers mogen lezen en schrijven).

**Let op:** Supabase pauzeert gratis projecten na een tijd zonder gebruik (ongeveer een week). De app blijft dan gewoon werken met wat erop staat; zet het project in het Supabase-dashboard weer aan en alles synchroniseert weer.

### Stap 3: als app op je telefoon
- iPhone/iPad: open de link in Safari → deelknop → *Zet op beginscherm*.

## Bestanden
| Bestand | Wat |
|---|---|
| `index.html` | de app |
| `bibliotheek.js` | plantenbibliotheek, standaardtaken en standaardzones |
| `supabase.sql` | database voor het delen |
| `sw.js`, `manifest.webmanifest`, `icon*` | offline werken en app-icoon |

## Later (versie 2 en verder)
- Plattegrond met luchtfoto als ondergrond
- Koppeling met Home Assistant (bodemvocht, beregening)
- Weer: vorstwaarschuwing, niet bemesten voor een hittegolf
- AI-knop in de app zelf, zodat Irene ook planten kan laten opzoeken

## Supabase wakker houden
Gratis Supabase-projecten pauzeren na een week zonder gebruik. De GitHub Action *Supabase wakker houden* (map `.github/workflows`) roept de database twee keer per week aan.
1. Draai het blok *Wakker houden* uit `supabase.sql` in de SQL Editor.
2. Zet in GitHub bij **Settings → Secrets and variables → Actions** twee secrets: `SUPABASE_URL` en `SUPABASE_KEY` (de publieke sleutel).
3. Test bij **Actions → Supabase wakker houden → Run workflow**.

Let op: GitHub zet geplande acties uit als er 60 dagen niets aan de repository is veranderd. Je krijgt dan een mail; één klik op *Enable workflow* zet hem weer aan.
