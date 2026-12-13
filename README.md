# SlyChess

Play chess against the computer in your browser. A Sly Solutions project (https://slysolutions.nl). Address: https://slysolutions.nl/chess/ (https://slysolutions.nl/slychess/ redirects there).

- One self-contained HTML file (about 200 KB), no network requests at all. The Content-Security-Policy is `default-src 'none'`, so the browser itself blocks anything from leaving the page.
- Own chess engine (`src/engine.js`): 0x88 board, alpha-beta, quiescence, transposition table. Verified with perft on six standard positions.
- Six levels (Pawn to King), clock with presets and custom time, drag or tap to move with snapping to legal squares, hints in four steps (which piece, the move, move plus reply, the plan) with 1 to 3 suggestions, take back and forward, evaluation bar, opening names, PGN and FEN.
- "Copy link" puts the whole game in the URL fragment (after `#`), which browsers never send to a server. Open the link anywhere to continue.
- Dutch and English, light, dark and nerd theme (pixel pieces, engine log, perft button).

## Build

```
python3 src/build.py
```

Writes `site/chess/index.html`. `python3 src/make_og.py` writes the share image `site/chess/og-image.png`. Deploy: upload both files to `public_html/chess/` (cPanel uploads one file at a time).

## Address

The app runs at `/chess/`. The old address `/slychess/` answers with a 301 from a `.htaccess` in that folder (kept in `Apps/sly-lab/redirects/slychess/`). A share link keeps working on both addresses: the server passes on the part after `?`, and the browser puts the part after `#` back behind the new address. Saved games and settings (`slychess_v1` in local storage) belong to the domain, not to the path, so they are still there at the new address.
