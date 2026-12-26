# SlyChess

**Play chess against the computer, in the browser.**
A single HTML file: no account, no cookies, no analytics, and nothing is sent to anyone. Can be installed as an app and works offline. Dutch and English.

Live: **https://slysolutions.nl/chess/** (since 10 December 2026, at this address since 13 December 2026). https://slysolutions.nl/slychess/ redirects there.

*Nederlands: zie [README.nl.md](README.nl.md). Design decisions (Dutch): [docs/BESLISSINGEN.md](docs/BESLISSINGEN.md).*

## What it does

- Six levels, from Pawn to King. The low levels look only a move or two ahead and make human-looking mistakes on purpose; the high levels search deeper and take more time. The thinking time of the computer can also be set by hand.
- Three ways to play: against the computer, two players on one device, or watch mode (computer against computer).
- Drag or tap to move. Only legal moves are possible, and the legal squares light up when a piece comes near. Works on a phone and on a desktop.
- Clock with the usual presets and a custom time, or no clock.
- Hints behind a slider, so that not everything is given away at once: which piece, the move, the move with the reply, the plan. One to three suggestions.
- Take back and forward through the whole game, with branching.
- Captured piece shown (option, on by default): it turns red, shrinks to the corner of its square and stays there until the next move. Can be switched during a game.
- Blunder coach (optional): warns before a big mistake is played and offers to take it back.
- Analysis after the game: best and worst move per player, blunders and mistakes, "first time right" percentage.
- Explain button at the end of a game: why it is checkmate or stalemate, written out per square and drawn on the board with arrows. A short rule text for the other endings.
- Evaluation bar, opening names, a clear arrow for the move the computer just played.
- Copy link: the whole game goes into the part of the URL after `#`. Open the link anywhere to continue. At the end of a game there is a link to share the result.
- PGN (copy or download) and FEN (copy or load a position).
- Dutch and English. Themes: auto, light, dark and nerd, in the slysolutions.nl style. Three piece sets: classic, pixel and letters.

### Nerd mode

The nerd theme has pixel pieces and a few extras that the other themes do not show:

- `search.tree`: watch live which moves the engine tries at each depth, which one is best and which are rejected.
- Threat map: colours every square that White or Black attacks.
- `engine.cfg`: build your own opponent with search depth, time per move, noise, chance of a random move and boldness.
- `engine.log` with a command line (`help` lists the commands) and a perft button.
- 8-bit sounds and a few hidden jokes.

## Privacy by design

Nothing is sent to anyone. Fonts, pieces and sounds are inside the one HTML file (about 238 KB), and the page's own code cannot make a connection: the Content Security Policy is `default-src 'none'` without `connect-src`, so the browser itself stops anything from leaving the page.

What the browser does fetch, and only from slysolutions.nl itself: the page (`index.html`), and for installing and offline use `manifest.webmanifest`, `sw.js` and three icons (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). The share image `og-image.png` is fetched by apps that show a link preview, not by the page. Those are plain file requests, as for any web page; they carry no game, no settings and no identifier. Nothing is shared with anyone else.

## Install and offline

Open https://slysolutions.nl/chess/ and choose "Install" (Chrome, Edge) or "Add to Home Screen" (iPhone, Android). SlyChess then opens in its own window, with the knight as its icon.

After the first visit the app also works without a connection. A service worker (`sw.js`) keeps a copy of the page and shows it at once; in the background it fetches the page again, and if that one is newer a button "Load new version" appears. It never reloads by itself, so a game in progress is not interrupted. Your game and settings stay in the browser, as before.

You can also download `site/chess/index.html` and open it from disk: it works the same, only without installing.

- Settings, the current game and the scores are kept in the local storage of the browser (`slychess_v1`). The theme (`bb_theme`) is shared with the other Sly apps.
- A share link carries the game after the `#`; a browser never sends that part to a server. You make the link and you share it.
- The only ways out of the page are the links in the footer: to slysolutions.nl and to this repository. They open when you tap them, and the page sends no referrer.

## The engine

The engine in `src/engine.js` is own work and has no dependencies.

- 0x88 board, legal move generation with make and unmake, Zobrist hashing.
- Alpha-beta search (principal variation search) with iterative deepening, quiescence search, a transposition table, null move, late move reductions, killer moves and history.
- Evaluation: material, piece-square tables and a mop-up term for won endgames.
- Move generation is verified with perft on six standard positions (for example 4,865,609 nodes from the start position at depth 5).
- It runs in a Web Worker made from a blob of the page itself, so the board and the clock stay smooth while it thinks.

It is a small engine made to be fun to play against, not a match for the strong engines.

## Build

```
python3 src/build.py
python3 src/make_og.py
python3 src/make_icon.py
```

`build.py` reads `src/app_template.html`, inlines the fonts, the logo, `engine.js` and `app.js`, computes the CSP hashes and writes `site/chess/index.html`. `make_og.py` writes the share image `site/chess/og-image.png` (needs Pillow). `make_icon.py` writes the icon, the knight of the pixel piece set (`src/icon-tab.png` for the browser tab, `src/icon-touch.png` for a shortcut on a phone; Pillow as well); `build.py` inlines both in the page as data URLs. `make_icon.py` also writes the three icons of the installed app to `site/chess/`. `manifest.webmanifest`, `sw.js` and `.htaccess` in `site/chess/` are written by hand. The `.htaccess` also sends `Permissions-Policy` (location, camera, microphone and the like are switched off for this app), `X-Content-Type-Options` and `Referrer-Policy`. After a change to the icon run `make_icon.py` first, then `build.py`. Deploy: upload the files in `site/chess/` to `public_html/chess/` (after a change to the page only `index.html`).

## Address

The app runs at `/chess/`. The old address `/slychess/` answers with a 301. A share link keeps working on both addresses: the server passes on the part after `?`, and the browser puts the part after `#` back behind the new address. Saved games and settings belong to the domain, not to the path, so they are still there at the new address.

## License

CC BY-NC-SA 4.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE). The name "SlyChess" and the Sly Solutions logo are not covered by that license. The Manrope and Space Mono fonts keep their own license (SIL Open Font License 1.1).

A Sly Solutions project · https://slysolutions.nl
