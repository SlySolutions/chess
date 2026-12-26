# SlyChess

**Schaken tegen de computer, in de browser.**
Eén HTML-bestand: geen account, geen cookies, geen statistieken en er wordt niets naar wie dan ook gestuurd. Te installeren als app en werkt offline. Nederlands en Engels.

Live: **https://slysolutions.nl/chess/** (sinds 10 december 2026, op dit adres sinds 13 december 2026). https://slysolutions.nl/slychess/ verwijst door.

*English: see [README.md](README.md). Ontwerpkeuzes: [docs/BESLISSINGEN.md](docs/BESLISSINGEN.md).*

## Wat het doet

- Zes niveaus, van Pion tot Koning. De lage niveaus kijken maar een of twee zetten vooruit en maken expres menselijke fouten; de hoge niveaus rekenen dieper en nemen meer tijd. De bedenktijd van de computer is ook zelf in te stellen.
- Drie manieren van spelen: tegen de computer, met twee spelers op één apparaat, of kijkmodus (computer tegen computer).
- Slepen of tikken. Alleen geldige zetten zijn mogelijk, en de geldige velden lichten op als een stuk in de buurt komt. Werkt op een telefoon en op een pc.
- Klok met de gebruikelijke standaardtijden en een eigen tijd, of zonder klok.
- Hints achter een schuifje, zodat niet alles meteen wordt prijsgegeven: welk stuk, de zet, de zet met het antwoord, het plan. Eén tot drie suggesties.
- Terug en vooruit door de hele partij, ook met een andere voortzetting.
- Geslagen stuk laten zien (optie, staat standaard aan): het kleurt rood, krimpt naar de hoek van zijn veld en blijft daar staan tot de volgende zet. Tijdens het spel aan en uit te zetten.
- Blundercoach (optie): waarschuwt voordat een grote fout gespeeld wordt en biedt aan de zet terug te nemen.
- Analyse na afloop: beste en slechtste zet per speler, blunders en foutjes, percentage "first time right".
- Uitleg-knop aan het einde van een partij: waarom het schaakmat of pat is, per veld uitgeschreven en met pijlen op het bord getekend. Bij de andere eindes een korte uitleg van de regel.
- Evaluatiebalk, openingsnamen, een duidelijke pijl voor de zet die de computer net deed.
- Kopieer link: de hele partij gaat in het deel van de URL na `#`. Open de link waar je wilt om verder te spelen. Aan het einde van een partij is er een link om het resultaat te delen.
- PGN (kopiëren of downloaden) en FEN (kopiëren of een stelling laden).
- Nederlands en Engels. Thema's: auto, licht, donker en nerd, in de stijl van slysolutions.nl. Drie sets stukken: klassiek, pixel en letters.

### Nerd-modus

Het nerd-thema heeft pixelstukken en een paar extra's die de andere thema's niet tonen:

- `search.tree`: kijk live mee welke zetten de engine per diepte probeert, welke de beste is en welke hij verwerpt.
- Dreigingskaart: kleurt elk veld dat wit of zwart aanvalt.
- `engine.cfg`: bouw je eigen tegenstander met zoekdiepte, tijd per zet, ruis, kans op zomaar een zet en durf.
- `engine.log` met een opdrachtregel (`help` toont de opdrachten) en een perft-knop.
- 8-bit geluid en een paar verborgen grapjes.

## Privacy als uitgangspunt

Er wordt niets naar wie dan ook gestuurd. Lettertypen, stukken en geluid zitten in het ene HTML-bestand (ongeveer 238 KB), en de code van de pagina kan zelf geen verbinding maken: de Content Security Policy is `default-src 'none'` zonder `connect-src`, dus de browser zelf houdt tegen dat er iets de pagina verlaat.

Wat de browser wel ophaalt, en alleen bij slysolutions.nl zelf: de pagina (`index.html`), en voor installeren en offline gebruik `manifest.webmanifest`, `sw.js` en drie pictogrammen (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). De deelafbeelding `og-image.png` wordt opgehaald door apps die een linkvoorbeeld tonen, niet door de pagina. Dat zijn gewone bestandsverzoeken, zoals bij elke webpagina; er gaat geen partij, geen instelling en geen kenmerk mee. Met niemand anders wordt iets gedeeld.

## Installeren en offline

Open https://slysolutions.nl/chess/ en kies "Installeren" (Chrome, Edge) of "Zet op beginscherm" (iPhone, Android). SlyChess opent dan in een eigen venster, met het paard als pictogram.

Na het eerste bezoek werkt de app ook zonder verbinding. Een service worker (`sw.js`) bewaart een kopie van de pagina en toont die meteen; op de achtergrond haalt hij de pagina opnieuw op, en is die nieuwer, dan verschijnt een knop "Nieuwe versie laden". Hij herlaadt nooit uit zichzelf, dus een lopende partij wordt niet onderbroken. Je partij en instellingen blijven in de browser, zoals voorheen.

Je kunt ook `site/chess/index.html` downloaden en vanaf schijf openen: dat werkt hetzelfde, alleen zonder installeren.

- Instellingen, de lopende partij en de scores staan in de lokale opslag van de browser (`slychess_v1`). Het thema (`bb_theme`) wordt gedeeld met de andere Sly-apps.
- Een deellink draagt de partij na de `#`; dat deel stuurt een browser nooit naar een server. Jij maakt de link en jij deelt hem.
- De enige wegen de pagina uit zijn de links in de voettekst: naar slysolutions.nl en naar deze repository. Ze openen als je erop tikt, en de pagina stuurt geen referrer mee.

## De engine

De engine in `src/engine.js` is eigen werk en heeft geen afhankelijkheden.

- 0x88-bord, geldige zetten met make en unmake, Zobrist-hashing.
- Alpha-beta (principal variation search) met iteratief verdiepen, quiescence, een transpositietabel, null move, late move reductions, killer moves en history.
- Evaluatie: materiaal, veldtabellen per stuk en een extra term om gewonnen eindspelen af te maken.
- De zetgeneratie is gecontroleerd met perft op zes standaardstellingen (bijvoorbeeld 4.865.609 stellingen vanaf de beginstand op diepte 5).
- Hij draait in een Web Worker uit een blob van de pagina zelf, zodat bord en klok soepel blijven terwijl hij rekent.

Het is een kleine engine die bedoeld is om leuk tegen te spelen, geen partij voor de sterke engines.

## Bouwen

```
python3 src/build.py
python3 src/make_og.py
python3 src/make_icon.py
```

`build.py` leest `src/app_template.html`, zet de lettertypen, het logo, `engine.js` en `app.js` erin, berekent de CSP-hashes en schrijft `site/chess/index.html`. `make_og.py` schrijft de deelafbeelding `site/chess/og-image.png` (heeft Pillow nodig). `make_icon.py` schrijft het pictogram, het paard uit de pixelstukken (`src/icon-tab.png` voor het tabblad, `src/icon-touch.png` voor een snelkoppeling op een telefoon; ook Pillow); `build.py` zet beide als data-URL in de pagina. `make_icon.py` schrijft ook de drie pictogrammen van de geïnstalleerde app naar `site/chess/`. `manifest.webmanifest`, `sw.js` en `.htaccess` in `site/chess/` zijn met de hand geschreven. De `.htaccess` stuurt ook `Permissions-Policy` mee (locatie, camera, microfoon en dergelijke staan voor deze app uit), `X-Content-Type-Options` en `Referrer-Policy`. Na een wijziging aan het pictogram eerst `make_icon.py` draaien, dan `build.py`. Plaatsen: de bestanden in `site/chess/` uploaden naar `public_html/chess/` (na een wijziging aan de pagina alleen `index.html`).

## Adres

De app draait op `/chess/`. Het oude adres `/slychess/` antwoordt met een 301. Een deellink blijft op beide adressen werken: de server geeft het deel na `?` door, en de browser plakt het deel na `#` weer achter het nieuwe adres. Opgeslagen partijen en instellingen horen bij het domein, niet bij de map, en staan er dus nog op het nieuwe adres.

## Licentie

CC BY-NC-SA 4.0, zie [LICENSE](LICENSE) en [NOTICE](NOTICE). De naam "SlyChess" en het logo van Sly Solutions vallen niet onder die licentie. De lettertypen Manrope en Space Mono houden hun eigen licentie (SIL Open Font License 1.1).

Een Sly Solutions-project · https://slysolutions.nl
