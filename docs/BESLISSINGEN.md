# Beslissingen

| Keuze | Reden | Afgewezen alternatief |
|---|---|---|
| Eigen engine in JavaScript | Geen code van derden, geen licentievragen, klein | Stockfish (WASM): veel sterker maar megabytes groot en GPL |
| Engine in een Worker uit een blob van de eigen pagina | Bord en klok blijven soepel tijdens het rekenen; CSP hoeft alleen `worker-src blob:` toe te staan | Rekenen in de hoofdthread (blijft als terugval bestaan) |
| Partij delen via het URL-fragment (`#m=...`) | Het fragment wordt nooit naar de server gestuurd; geen opslag nodig | Opslaan op de server met een code |
| Eigen getekende stukken (klassiek, pixel, letters) | Geen afhankelijkheid van systeemlettertypen of sets van derden | Unicode-schaaktekens, bestaande stukkensets |
| Niveaus 1 tot 3 met ruis in de zetkeuze, 4 tot 6 op diepte en tijd | Zwakke niveaus moeten menselijke fouten maken, niet alleen ondiep rekenen | Alleen zoekdiepte verlagen |
| Thema-sleutel `bb_theme` gedeeld met de andere Sly-apps | Eén themakeuze voor de hele site | Eigen sleutel per app |
| Adres `/chess/`; `/slychess/` verwijst door met een 301 uit een `.htaccess` in die map zelf (13 december 2026) | Kort adres. Een 301 behoudt het deel na `?`, en de browser plakt het deel na `#` (de deellink) zelf weer achter het nieuwe adres. Werkt zonder JavaScript, ook voor linkvoorbeelden. De root van de site blijft onaangeroerd, en terugdraaien is dat ene bestand weghalen: de oude `index.html` staat er nog onder | Doorverwijspagina met meta-refresh (verliest `?` en `#`) of met een script (werkt niet zonder JavaScript en niet voor linkvoorbeelden); een regel in de `.htaccess` van de root (hoort bij de hoofdsite) |
| Geen verhuizing van opgeslagen gegevens | `slychess_v1` en `bb_theme` staan in localStorage, en die hoort bij `https://slysolutions.nl`, niet bij de map. Op `/chess/` staat dus dezelfde partij | Gegevens meegeven in de doorverwijzing |
| Extra's (denkboom, dreigingskaart, eigen engine, 8-bit geluid, grapjes) alleen in het nerd-thema | De gewone thema's blijven rustig; wie nerd kiest wil dit juist zien | Losse instellingen in elk thema |
| Verwijzingen naar het vak van Sly Solutions alleen als knipoog (first time right in de analyse, poka-yoke en Lean-opdrachten in nerd) | De pagina blijft een schaakspel; wie het niet zoekt merkt er niets van | Zichtbare tekst of links over de dienstverlening |
| Uitleg bij het einde als knop die pas bij het einde verschijnt | Je ziet hem alleen als er iets uit te leggen valt; tekst en pijlen samen, omdat een aanval van ver op een telefoon moeilijk te zien is | Een instelling die altijd uitleg toont; alleen tekst |
| Licentie CC BY-NC-SA 4.0, naam en logo uitgezonderd; broncode op GitHub met een link in de voettekst (13 december 2026) | Iedereen mag meekijken, leren en verder bouwen, niet commercieel en met naamsvermelding. Gelijk aan Sly Weather en SlyMath | MIT (staat commercieel hergebruik toe); geen licentie (onduidelijk wat mag) |
| Pushen naar GitHub met een eigen deploy key voor alleen deze repository | De sleutel kan niets buiten deze repository, en er is geen persoonlijke login of token op de bouwmachine nodig | Een persoonlijk toegangstoken met toegang tot alle repositories |
| Repository op GitHub heet `SlySolutions/chess`, net als het adres van de pagina; de oude naam `slychess` verwijst door (13 december 2026) | Eén korte naam voor pagina en broncode. De app zelf blijft SlyChess heten | De naam `slychess` houden, met een ander adres dan de pagina |
