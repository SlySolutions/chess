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
