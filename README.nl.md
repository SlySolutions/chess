# SlyChess

Schaken tegen de computer in je browser. Een Sly Solutions-project (https://slysolutions.nl). Adres: https://slysolutions.nl/chess/ (https://slysolutions.nl/slychess/ verwijst door).

- Eén los HTML-bestand (ongeveer 200 KB), geen enkel netwerkverzoek. De Content-Security-Policy is `default-src 'none'`: de browser zelf houdt tegen dat er iets de pagina verlaat.
- Eigen schaakengine (`src/engine.js`), gecontroleerd met perft op zes standaardstellingen.
- Zes niveaus (Pion tot Koning), klok met standaardtijden en eigen tijd, slepen of tikken met vastklikken op geldige velden, hints in vier stappen met 1 tot 3 suggesties, terug en vooruit, evaluatiebalk, openingsnamen, PGN en FEN.
- "Kopieer link" zet de hele partij in het deel van de URL na `#`. Dat deel stuurt een browser nooit naar een server. Open de link waar je wilt om verder te spelen.
- Nederlands en Engels, licht, donker en nerd (pixelstukken, engine-log, perft-knop).

## Bouwen

```
python3 src/build.py
```

Schrijft `site/chess/index.html`. `python3 src/make_og.py` schrijft de deelafbeelding `site/chess/og-image.png`. Plaatsen: beide bestanden uploaden naar `public_html/chess/` (cPanel uploadt één bestand per keer).

## Adres

De app draait op `/chess/`. Het oude adres `/slychess/` antwoordt met een 301 uit een `.htaccess` in die map (bewaard in `Apps/sly-lab/redirects/slychess/`). Een deellink blijft op beide adressen werken: het deel na `?` geeft de server door, en het deel na `#` plakt de browser zelf weer achter het nieuwe adres. Bewaarde partijen en instellingen (`slychess_v1` in de lokale opslag) horen bij het domein en niet bij het pad, dus die staan er op het nieuwe adres nog.
