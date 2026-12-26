/* SlyChess user interface. A Sly Solutions project (https://slysolutions.nl). No network requests, ever. */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LS = 'slychess_v1';
const E = SlyEngine();

/* ---------- Texts ---------- */
const T = {
nl: {
  title: 'SlyChess: schaken tegen de computer, zonder dat er iets je browser verlaat',
  eyebrow: 'Schaken · privé · in je browser', h1: 'Schaak tegen de computer',
  intro: 'Zes niveaus, een klok, hints die je zelf doseert en zetten terugnemen. Alles rekent in je eigen browser: geen account, geen cookies, niets wordt verstuurd.',
  thAuto: 'Volg apparaat', thLight: 'Licht', thDark: 'Donker',
  undo: 'Terug', redo: 'Vooruit', hintBtn: 'Hint', flip: 'Draai', first: 'Begin', last: 'Einde', pause: 'Pauze', resume: 'Verder', resign: 'Opgeven', sure: 'Zeker?',
  newTitle: 'Nieuw spel', opp: 'Tegenstander', oppCpu: 'Computer', oppHuman: '2 spelers', color: 'Jij speelt', white: 'Wit', black: 'Zwart', random: 'Willekeurig',
  clock: 'Klok', minutes: 'Minuten per speler', increment: 'Seconden erbij per zet', noClock: 'Geen klok', custom: 'Eigen tijd', std: 'standaard', minShort: 'min',
  newGame: 'Start nieuw spel', newSure: 'Zeker? Dit spel stopt', draw: 'Remise aanbieden',
  hintTitle: 'Hint', hintHow: 'Hoeveel wil je prijsgeven?', hd1: 'Welk stuk', hd2: 'De zet', hd3: 'Zet + antwoord', hd4: 'Het plan',
  hintCount: 'Aantal suggesties', hintGo: 'Geef hint', hintHide: 'Verberg', hintBusy: 'Even rekenen', hintNone: 'Geen hint mogelijk in deze stelling.',
  hintPiece: 'Kijk eens naar je {p} op {s}.', hintUsed: '{n} gebruikt', hintIdle: 'Schuif naar rechts voor meer. De hint blijft staan tot je zet.',
  movesTitle: 'Zetten', copyLink: 'Kopieer link naar deze stand', copyPgn: 'Kopieer PGN', dlPgn: 'Download PGN',
  linkNote: 'De link bevat de hele partij (zetten, klok, niveau). Open hem op elk apparaat om verder te spelen. Er wordt niets opgeslagen op een server.',
  optTitle: 'Opties', oSound: 'Geluid', oDots: 'Mogelijke zetten tonen', oEval: 'Evaluatiebalk (wie staat beter)', oQueen: 'Altijd promoveren tot dame', oSet: 'Stukken', setAuto: 'Volg thema', setClassic: 'Klassiek', setPixel: 'Pixel', setLetters: 'Letters',
  oFen: 'Stelling (FEN)', copyFen: 'Kopieer FEN', loadFen: 'Laad', badFen: 'Deze stelling is niet geldig.',
  keys: 'Toetsen: <kbd>←</kbd> terug · <kbd>→</kbd> vooruit · <kbd>H</kbd> hint · <kbd>F</kbd> bord draaien. Op het bord: pijltjes en <kbd>Enter</kbd>.',
  statTitle: 'Jouw score', statReset: 'Wis score', won: 'gewonnen', drawn: 'remise', lost: 'verloren',
  footA: 'Een <b>Sly Solutions</b>-project', footSrc: 'Broncode op GitHub', footB: 'Alles draait in je browser · er wordt niets verstuurd · geen cookies, geen trackers',
  you: 'Jij', computer: 'Computer', level: 'niveau',
  toMove: '{c} is aan zet', yourMove: 'Jij bent aan zet', check: 'Schaak!', thinking: 'Computer denkt', paused: 'Gepauzeerd. Tik om verder te gaan.',
  browsing: 'Zet {a} van {b}. Speel een zet om vanaf hier verder te gaan.', moveNo: 'zet {n}',
  rMate: 'Schaakmat. {c} wint', rStale: 'Pat: remise', rFifty: 'Remise (50 zetten zonder slag of pionzet)', rRep: 'Remise (drie keer dezelfde stelling)', rMat: 'Remise (te weinig materiaal)',
  rTime: 'Tijd op. {c} wint', rResign: '{l} geeft op. {c} wint', rAgree: 'Remise overeengekomen', youWin: 'Gewonnen!', youLose: 'Verloren', itsDraw: 'Remise',
  drawNo: 'De computer wil doorspelen.', drawYes: 'De computer neemt remise aan.',
  updReady: 'Nieuwe versie laden', copied: 'Gekopieerd', linkCopied: 'Link gekopieerd. Open hem waar je maar wilt.', loaded: 'Partij geladen uit de link', resumed: 'Je vorige partij staat klaar',
  pieces: ['', 'pion', 'paard', 'loper', 'toren', 'dame', 'koning'], lv: ['', 'Pion', 'Paard', 'Loper', 'Toren', 'Dame', 'Koning', 'Sly'],
  lvd: ['', 'Net begonnen: zet vaak zomaar iets en laat stukken hangen.', 'Beginner: pakt wat er te pakken valt, maar vergist zich geregeld.', 'Gezellige tegenstander: speelt redelijk en mist af en toe iets.', 'Serieus: rekent een paar zetten diep, ongeveer 1 seconde per zet.', 'Sterk: denkt tot 2,5 seconde per zet en straft fouten af.', 'Op zijn sterkst: tot 6 seconden per zet. Succes.', 'De Vos zelf: tot 10 seconden per zet. Geen verspilling, elke zet telt.'],
  nerdCol: 'groen = wit · oranje = zwart', oGone: 'Geslagen stuk laten zien', oBlind: 'Blindschaken (stukken verborgen)', player: 'Speler', sharedGame: 'Gedeelde partij: blader met Terug en Vooruit', loadedShared: 'Gedeelde partij geladen', shareRes: 'Deel resultaat', resCopied: 'Resultaat met link gekopieerd',
  shWon: 'Ik won van SlyChess niveau {n} ({l}) in {z} zetten{h}.', shLost: 'SlyChess niveau {n} ({l}) won van mij in {z} zetten{h}.', shDraw: 'Remise tegen SlyChess niveau {n} ({l}) na {z} zetten{h}.', sh2p: 'Partij van {z} zetten op SlyChess, uitslag {r}.',
  shNoHint: ', zonder hints', shHints: ', met {k} hint(s)', shSee: 'Bekijk de partij:', shBy: 'SlyChess is een Sly Solutions-project: schaken zonder account, cookies of tracking.',
  oppDemo: 'Kijken', lv2: 'Niveau zwart', oCoach: 'Blundercoach (waarschuwt bij een grote fout)', coachBusy: 'Coach kijkt mee', coachWarn: 'Weet je het zeker? Deze zet kost je waarschijnlijk {w}.', coachMate: 'Weet je het zeker? Na deze zet loop je mat.', coachReply: 'Het antwoord kan zijn: {m}.', coachBack: 'Terugnemen', coachGo: 'Toch spelen',
  cw: ['een pion of twee', 'een stuk', 'een toren', 'een dame'],
  anBtn: 'Analyseer partij', anBusy: 'Analyse: stelling {a} van {b}', anBest: 'Beste zet', anWorst: 'Slechtste zet', anCost: 'kostte ongeveer {x}', anBetter: 'beter was {m}', anSum: 'First time right {f}% · {b} blunder(s) · {m} foutje(s) · gemiddeld verlies {x} per zet', anNone: 'geen echte fouten gevonden', anYou: 'Jij',
  trIdle: 'wacht op een zoekopdracht ...', trBest: 'beste', trCut: 'verworpen', trOld: 'overtroffen', trDepth: 'diepte',
  thTitle: 'Dreigingskaart (blauw: wit valt aan, oranje: zwart)', kUse: 'Gebruik deze instellingen als tegenstander', kDepth: 'Zoekdiepte', kTime: 'Tijd per zet', kNoise: 'Ruis (fouten)', kRand: 'Kans op zomaar een zet', kBold: 'Durf (aanvallen, remise mijden)', kNote: 'Met ruis boven 0 rekent hij hooguit 4 diep.', custom7: 'Eigen engine',
  unlock: 'Je hebt de Koning verslagen. Er is een zevende tegenstander verschenen ...', jFool: 'Gekkenmat! Sneller kan het niet.', jScholar: 'Herdersmat. De oudste truc uit het boek.', jEp: 'En passant. Ja, dat mag echt.', jUnder: 'Onderpromotie. Stijlpunten.',
  cliSudo: 'Permission denied. Leuk geprobeerd.', cliXyzzy: 'Er gebeurt niets.', cliWho: 'een pion met ambitie', cliExit: 'Er is geen ontsnappen aan. Zet je volgende zet.', cliUnlock: 'toegang verleend: niveau 7',
  anRoot: 'Hoofdoorzaak', oCoachN: 'Poka-yoke (blundercoach: fouten voorkomen voor ze gemaakt worden)',
  cliAbout: 'SlyChess is een project van Sly Solutions: interim procesverbetering in de maakindustrie (Lean, standaardwerk, coaching). slysolutions.nl', cliKaizen: 'Kaizen: elke partij een fout minder dan de vorige.', cliGemba: 'Gemba: ga naar het bord, kijk zelf, en zet dan pas.', cliPdca: 'Plan: hint. Do: zet. Check: analyse. Act: nieuwe partij.', cli5s: '5S: ruim eerst je stukken op, ze staan elkaar in de weg.',
  xBtn: 'Uitleg', thePc: ['', 'de pion', 'het paard', 'de loper', 'de toren', 'de dame', 'de koning'], xOn: '{p} op {s}', xAnd: ' en ',
  xMate: '{c} staat schaak door {a} en kan er niet meer uit. De koning op {k} kan nergens heen:', xMateEnd: 'De schaakgever slaan of er een stuk tussen zetten kan ook niet. Schaak zonder uitweg is schaakmat.',
  xStale: '{c} is aan zet en staat niet schaak, maar heeft geen enkele geldige zet. Dat heet pat, en pat is remise. De koning op {k} kan nergens heen:', xStaleEnd: 'De andere stukken van {c} staan vast of zouden de eigen koning schaak zetten.',
  xOwn: 'daar staat een eigen stuk', xAtt: 'aangevallen door {a}', xLine: 'ligt op dezelfde lijn als {a}; daar blijft de koning schaak staan', xProt: 'slaan kan niet, het stuk is gedekt door {a}',
  xFifty: 'Er is 50 zetten lang niets geslagen en geen pion verzet. Volgens de regels is het dan remise.', xRep: 'Dezelfde stelling is drie keer voorgekomen, met dezelfde speler aan zet. Dan is het remise.', xMat: 'Geen van beide spelers heeft nog genoeg stukken om mat te kunnen zetten (alleen koningen, of een koning met een enkele loper of een enkel paard). Dat geldt ook als bij iemand de tijd op is.',
  xTime: 'De klok van {l} stond op nul. Wie door de tijd heen is, verliest, hoe de stelling ook is.', xResign: '{l} heeft de partij opgegeven. Er stond geen mat op het bord.', xAgree: 'Beide spelers zijn remise overeengekomen.',
  think: 'Bedenktijd computer', thinkAuto: 'Automatisch', thinkNote: 'De computer zet pas als deze tijd om is. Alleen het hoogste niveau (Koning) wordt sterker van meer tijd.', oArrow: 'Pijl bij de zet van de computer', cpuPlayed: 'Computer speelde {m} ({a} naar {b})',
  cliPh: 'typ help, e2e4, Pf3, undo, fen ...', cliHelp: 'opdrachten: <zet> (e2e4 of Pf3) · moves · undo · redo · new · flip · hint · go · fen · board · eval · level 1-6 · perft 1-5 · about', cliBad: 'onbekend of niet mogelijk: ',
},
en: {
  title: 'SlyChess: play chess against the computer, nothing leaves your browser',
  eyebrow: 'Chess · private · in your browser', h1: 'Play chess against the computer',
  intro: 'Six levels, a clock, hints you can dose yourself and take-backs. Everything is calculated in your own browser: no account, no cookies, nothing is sent anywhere.',
  thAuto: 'Follow device', thLight: 'Light', thDark: 'Dark',
  undo: 'Back', redo: 'Forward', hintBtn: 'Hint', flip: 'Flip', first: 'Start', last: 'End', pause: 'Pause', resume: 'Resume', resign: 'Resign', sure: 'Sure?',
  newTitle: 'New game', opp: 'Opponent', oppCpu: 'Computer', oppHuman: '2 players', color: 'You play', white: 'White', black: 'Black', random: 'Random',
  clock: 'Clock', minutes: 'Minutes per player', increment: 'Seconds added per move', noClock: 'No clock', custom: 'Custom time', std: 'default', minShort: 'min',
  newGame: 'Start new game', newSure: 'Sure? This game ends', draw: 'Offer a draw',
  hintTitle: 'Hint', hintHow: 'How much do you want revealed?', hd1: 'Which piece', hd2: 'The move', hd3: 'Move + reply', hd4: 'The plan',
  hintCount: 'Number of suggestions', hintGo: 'Give hint', hintHide: 'Hide', hintBusy: 'Calculating', hintNone: 'No hint available in this position.',
  hintPiece: 'Have a look at your {p} on {s}.', hintUsed: '{n} used', hintIdle: 'Slide right for more. The hint stays until you move.',
  movesTitle: 'Moves', copyLink: 'Copy link to this position', copyPgn: 'Copy PGN', dlPgn: 'Download PGN',
  linkNote: 'The link holds the whole game (moves, clock, level). Open it on any device to continue. Nothing is stored on a server.',
  optTitle: 'Options', oSound: 'Sound', oDots: 'Show possible moves', oEval: 'Evaluation bar (who is better)', oQueen: 'Always promote to a queen', oSet: 'Pieces', setAuto: 'Follow theme', setClassic: 'Classic', setPixel: 'Pixel', setLetters: 'Letters',
  oFen: 'Position (FEN)', copyFen: 'Copy FEN', loadFen: 'Load', badFen: 'This position is not valid.',
  keys: 'Keys: <kbd>←</kbd> back · <kbd>→</kbd> forward · <kbd>H</kbd> hint · <kbd>F</kbd> flip board. On the board: arrows and <kbd>Enter</kbd>.',
  statTitle: 'Your score', statReset: 'Clear score', won: 'won', drawn: 'drawn', lost: 'lost',
  footA: 'A <b>Sly Solutions</b> project', footSrc: 'Source on GitHub', footB: 'Everything runs in your browser · nothing is sent anywhere · no cookies, no trackers',
  you: 'You', computer: 'Computer', level: 'level',
  toMove: '{c} to move', yourMove: 'Your move', check: 'Check!', thinking: 'Computer is thinking', paused: 'Paused. Tap to continue.',
  browsing: 'Move {a} of {b}. Play a move to continue from here.', moveNo: 'move {n}',
  rMate: 'Checkmate. {c} wins', rStale: 'Stalemate: draw', rFifty: 'Draw (50 moves without capture or pawn move)', rRep: 'Draw (threefold repetition)', rMat: 'Draw (insufficient material)',
  rTime: 'Out of time. {c} wins', rResign: '{l} resigns. {c} wins', rAgree: 'Draw agreed', youWin: 'You won!', youLose: 'You lost', itsDraw: 'Draw',
  drawNo: 'The computer wants to play on.', drawYes: 'The computer accepts the draw.',
  updReady: 'Load new version', copied: 'Copied', linkCopied: 'Link copied. Open it anywhere you like.', loaded: 'Game loaded from the link', resumed: 'Your previous game is ready',
  pieces: ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'], lv: ['', 'Pawn', 'Knight', 'Bishop', 'Rook', 'Queen', 'King', 'Sly'],
  lvd: ['', 'Just started: often plays something random and leaves pieces hanging.', 'Beginner: grabs what it can, but slips up regularly.', 'Friendly opponent: plays decently and misses something now and then.', 'Serious: calculates a few moves deep, about 1 second per move.', 'Strong: thinks up to 2.5 seconds per move and punishes mistakes.', 'At full strength: up to 6 seconds per move. Good luck.', 'The Fox itself: up to 10 seconds per move. No waste, every move counts.'],
  nerdCol: 'green = white · orange = black', oGone: 'Show the captured piece', oBlind: 'Blindfold chess (pieces hidden)', player: 'Player', sharedGame: 'Shared game: browse with Back and Forward', loadedShared: 'Shared game loaded', shareRes: 'Share result', resCopied: 'Result and link copied',
  shWon: 'I beat SlyChess level {n} ({l}) in {z} moves{h}.', shLost: 'SlyChess level {n} ({l}) beat me in {z} moves{h}.', shDraw: 'A draw against SlyChess level {n} ({l}) after {z} moves{h}.', sh2p: 'A game of {z} moves on SlyChess, result {r}.',
  shNoHint: ', without hints', shHints: ', with {k} hint(s)', shSee: 'Replay the game:', shBy: 'SlyChess is a Sly Solutions project: chess without account, cookies or tracking.',
  oppDemo: 'Watch', lv2: 'Level for Black', oCoach: 'Blunder coach (warns before a big mistake)', coachBusy: 'Coach is checking', coachWarn: 'Are you sure? This move probably costs you {w}.', coachMate: 'Are you sure? After this move you get mated.', coachReply: 'The reply could be: {m}.', coachBack: 'Take back', coachGo: 'Play it anyway',
  cw: ['a pawn or two', 'a piece', 'a rook', 'a queen'],
  anBtn: 'Analyse game', anBusy: 'Analysis: position {a} of {b}', anBest: 'Best move', anWorst: 'Worst move', anCost: 'cost about {x}', anBetter: 'better was {m}', anSum: 'First time right {f}% · {b} blunder(s) · {m} mistake(s) · average loss {x} per move', anNone: 'no real mistakes found', anYou: 'You',
  trIdle: 'waiting for a search ...', trBest: 'best', trCut: 'rejected', trOld: 'overtaken', trDepth: 'depth',
  thTitle: 'Threat map (blue: White attacks, orange: Black)', kUse: 'Use these settings as the opponent', kDepth: 'Search depth', kTime: 'Time per move', kNoise: 'Noise (mistakes)', kRand: 'Chance of a random move', kBold: 'Boldness (attack, avoid draws)', kNote: 'With noise above 0 it searches at most 4 deep.', custom7: 'Custom engine',
  unlock: 'You beat the King. A seventh opponent has appeared ...', jFool: "Fool's mate! It cannot be done faster.", jScholar: "Scholar's mate. The oldest trick in the book.", jEp: 'En passant. Yes, that really is allowed.', jUnder: 'Underpromotion. Style points.',
  cliSudo: 'Permission denied. Nice try.', cliXyzzy: 'Nothing happens.', cliWho: 'a pawn with ambitions', cliExit: 'There is no escape. Play your next move.', cliUnlock: 'access granted: level 7',
  anRoot: 'Root cause', oCoachN: 'Poka-yoke (blunder coach: prevent mistakes before they are made)',
  cliAbout: 'SlyChess is a project by Sly Solutions: interim business improvement in manufacturing (Lean, standard work, coaching). slysolutions.nl', cliKaizen: 'Kaizen: one mistake fewer in every game.', cliGemba: 'Gemba: go to the board, look for yourself, and only then move.', cliPdca: 'Plan: hint. Do: move. Check: analysis. Act: new game.', cli5s: '5S: tidy up your pieces first, they are in each other\'s way.',
  xBtn: 'Explain', thePc: ['', 'the pawn', 'the knight', 'the bishop', 'the rook', 'the queen', 'the king'], xOn: '{p} on {s}', xAnd: ' and ',
  xMate: '{c} is in check from {a} and cannot get out of it. The king on {k} has nowhere to go:', xMateEnd: 'Capturing the checking piece or putting a piece in between is not possible either. Check with no way out is checkmate.',
  xStale: '{c} is to move and is not in check, but has no legal move at all. That is stalemate, and stalemate is a draw. The king on {k} has nowhere to go:', xStaleEnd: 'The other pieces of {c} are stuck or would expose their own king to check.',
  xOwn: 'a piece of the same colour is there', xAtt: 'attacked by {a}', xLine: 'is on the same line as {a}; the king would still be in check there', xProt: 'cannot be captured, the piece is protected by {a}',
  xFifty: 'For 50 moves nothing was captured and no pawn was moved. By the rules that is a draw.', xRep: 'The same position occurred three times with the same player to move. That is a draw.', xMat: 'Neither player has enough pieces left to give checkmate (only kings, or a king with a single bishop or a single knight). This also applies when someone runs out of time.',
  xTime: 'The clock of {l} reached zero. Whoever runs out of time loses, whatever the position.', xResign: '{l} resigned the game. There was no checkmate on the board.', xAgree: 'Both players agreed to a draw.',
  think: 'Computer thinking time', thinkAuto: 'Automatic', thinkNote: 'The computer moves only when this time is up. Only the top level (King) gets stronger with more time.', oArrow: 'Arrow on the computer move', cpuPlayed: 'Computer played {m} ({a} to {b})',
  cliPh: 'type help, e2e4, Nf3, undo, fen ...', cliHelp: 'commands: <move> (e2e4 or Nf3) · moves · undo · redo · new · flip · hint · go · fen · board · eval · level 1-6 · perft 1-5 · about', cliBad: 'unknown or not possible: ',
} };
const t = (k, v) => { let s = T[S.lang][k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };

const LEVELS = [null,
  { depth: 1, noise: 260, rand: 0.3 }, { depth: 2, noise: 130, rand: 0.08 }, { depth: 3, noise: 45, book: 1 },
  { depth: 5, time: 1000, book: 1 }, { depth: 8, time: 2500, book: 1 }, { depth: 60, time: 6000, book: 1 }, { depth: 60, time: 10000, book: 1 }];
const CLOCKS = ['off', '1+0', '3+2', '5+0', '10+0', '15+10', '30+0', 'custom'];

/* Openings: [nl, en, moves, usable as book line] */
const OPEN = [
  ['Koningspion', "King's Pawn", 'e2e4', 1], ['Open spel', 'Open Game', 'e2e4 e7e5', 1],
  ['Spaans', 'Ruy Lopez', 'e2e4 e7e5 g1f3 b8c6 f1b5', 1], ['Spaans, hoofdvariant', 'Ruy Lopez, main line', 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7', 1],
  ['Italiaans', 'Italian Game', 'e2e4 e7e5 g1f3 b8c6 f1c4', 1], ['Giuoco Piano', 'Giuoco Piano', 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6', 1],
  ['Tweepaardenspel', 'Two Knights Defence', 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6', 1], ['Schots', 'Scotch Game', 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4', 1],
  ['Russisch', 'Petrov Defence', 'e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4', 1], ['Philidor', 'Philidor Defence', 'e2e4 e7e5 g1f3 d7d6', 0],
  ['Koningsgambiet', "King's Gambit", 'e2e4 e7e5 f2f4', 0], ['Weens', 'Vienna Game', 'e2e4 e7e5 b1c3', 0],
  ['Siciliaans', 'Sicilian Defence', 'e2e4 c7c5', 1], ['Siciliaans, Najdorf', 'Sicilian, Najdorf', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6', 1],
  ['Siciliaans, Draak', 'Sicilian, Dragon', 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6', 1], ['Open Siciliaans', 'Open Sicilian', 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4', 1],
  ['Siciliaans, Alapin', 'Sicilian, Alapin', 'e2e4 c7c5 c2c3', 0],
  ['Frans', 'French Defence', 'e2e4 e7e6 d2d4 d7d5', 1], ['Frans, doorschuifvariant', 'French, Advance', 'e2e4 e7e6 d2d4 d7d5 e4e5 c7c5', 1], ['Frans, klassiek', 'French, Classical', 'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6', 1],
  ['Caro-Kann', 'Caro-Kann Defence', 'e2e4 c7c6 d2d4 d7d5', 1], ['Caro-Kann, klassiek', 'Caro-Kann, Classical', 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4', 1],
  ['Scandinavisch', 'Scandinavian Defence', 'e2e4 d7d5 e4d5 d8d5 b1c3 d5a5', 1], ['Pirc', 'Pirc Defence', 'e2e4 d7d6 d2d4 g8f6 b1c3 g7g6', 1], ['Aljechin', 'Alekhine Defence', 'e2e4 g8f6', 0],
  ['Damepion', "Queen's Pawn", 'd2d4', 1], ['Damegambiet', "Queen's Gambit", 'd2d4 d7d5 c2c4', 1], ['Geweigerd damegambiet', "Queen's Gambit Declined", 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6', 1],
  ['Aangenomen damegambiet', "Queen's Gambit Accepted", 'd2d4 d7d5 c2c4 d5c4', 1], ['Slavisch', 'Slav Defence', 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6', 1],
  ['Londens systeem', 'London System', 'd2d4 d7d5 g1f3 g8f6 c1f4', 1], ['Indisch', 'Indian Defence', 'd2d4 g8f6', 1],
  ['Konings-Indisch', "King's Indian Defence", 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6', 1], ['Grunfeld-Indisch', 'Grunfeld Defence', 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5', 1],
  ['Nimzo-Indisch', 'Nimzo-Indian Defence', 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4', 1], ['Dame-Indisch', "Queen's Indian Defence", 'd2d4 g8f6 c2c4 e7e6 g1f3 b7b6', 1],
  ['Benoni', 'Benoni Defence', 'd2d4 g8f6 c2c4 c7c5', 0], ['Hollands', 'Dutch Defence', 'd2d4 f7f5', 0],
  ['Engels', 'English Opening', 'c2c4', 1], ['Engels, omgekeerd Siciliaans', 'English, Reversed Sicilian', 'c2c4 e7e5 b1c3 g8f6', 1],
  ['Reti', 'Reti Opening', 'g1f3 d7d5 c2c4', 1], ['Reti', 'Reti Opening', 'g1f3', 1],
  ['Nimzo-Larsen', 'Nimzo-Larsen Attack', 'b2b3', 0], ['Bird', "Bird's Opening", 'f2f4', 0], ['Grob', "Grob's Attack", 'g2g4', 0], ['Orang-oetan', 'Orangutan', 'b2b4', 0],
  ['Gekkenmat', "Fool's Mate", 'f2f3 e7e5 g2g4 d8h4', 0], ['Herdersmat', "Scholar's Mate", 'e2e4 e7e5 d1h5 b8c6 f1c4 g8f6 h5f7', 0],
];

/* ---------- Pieces ---------- */
const BASE = '<path class="cl" d="M24 90v-5q0-7 8-7h36q8 0 8 7v5z"/>';
const CLASSIC = [null,
  '<path class="cl" d="M42 44q5 17-11 34h38q-16-17-11-34z"/><rect class="cl" x="36" y="40" width="28" height="8" rx="4"/><circle class="cl" cx="50" cy="28" r="13"/>' + BASE,
  '<path class="cl" d="M32 78c0-17 8-23 13-32-6 3-12 8-18 6-5-2-5-8-1-12l14-15V13l9 8c16 0 26 15 24 34-1 8-2 16-2 23z"/><circle class="dt" cx="41" cy="33" r="2.6" stroke-width="0"/><path class="dt" d="M60 30q6 10 5 24" fill="none"/>' + BASE,
  '<path class="cl" d="M43 60q3 9-12 18h38q-15-9-12-18z"/><rect class="cl" x="37" y="53" width="26" height="8" rx="4"/><path class="cl" d="M50 17c14 12 17 25 9 36H41c-8-11-5-24 9-36z"/><path class="dt" d="M53 28l-7 12" fill="none"/><circle class="cl" cx="50" cy="12" r="5"/>' + BASE,
  '<path class="cl" d="M33 40h34l4 38H29z"/><path class="cl" d="M27 18h11v8h7v-8h10v8h7v-8h11v22H27z"/>' + BASE,
  '<path class="cl" d="M31 64h38l3 14H28z"/><path class="cl" d="M20 36l11 30h38l11-30-13 15-3-24-8 22-6-27-6 27-8-22-3 24z"/><circle class="cl" cx="20" cy="32" r="5"/><circle class="cl" cx="36" cy="23" r="5"/><circle class="cl" cx="50" cy="17" r="5"/><circle class="cl" cx="64" cy="23" r="5"/><circle class="cl" cx="80" cy="32" r="5"/>' + BASE,
  '<path class="cl" d="M32 66h36l3 12H29z"/><path class="cl" d="M50 42c-5-10-24-9-23 4 1 10 8 14 6 22h34c-2-8 5-12 6-22 1-13-18-14-23-4z"/><path class="cl" d="M46 6h8v7h7v8h-7v10h-8V21h-7v-8h7z"/>' + BASE];
const BITS = [null,
  ['............', '............', '.....##.....', '....####....', '....####....', '.....##.....', '....####....', '.....##.....', '....####....', '...######...', '..########..', '..########..'],
  ['............', '....#.#.....', '...#####....', '..#######...', '.###.####...', '.########...', '.###..####..', '.....#####..', '....######..', '...#######..', '..#########.', '..#########.'],
  ['.....##.....', '.....##.....', '....####....', '...##.###...', '...#.####...', '...######...', '....####....', '.....##.....', '....####....', '...######...', '..########..', '..########..'],
  ['............', '..##.##.##..', '..########..', '..########..', '...######...', '...######...', '...######...', '...######...', '...######...', '..########..', '.##########.', '.##########.'],
  ['............', '#..#.##.#..#', '#..#.##.#..#', '##.######.##', '.##########.', '.##########.', '..########..', '..########..', '...######...', '..########..', '.##########.', '.##########.'],
  ['.....##.....', '...######...', '.....##.....', '.....##.....', '.##.####.##.', '############', '############', '.##########.', '..########..', '..########..', '.##########.', '.##########.']];
const PIX = BITS.map(b => {
  if (!b) return ''; let o = '';
  b.forEach((row, y) => { let x = 0; while (x < 12) { if (row[x] !== '#') { x++; continue; } let x2 = x; while (x2 < 12 && row[x2] === '#') x2++; o += '<rect class="px" x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="1.02"/>'; x = x2; } });
  return o;
});
const FOX = '<div class="pc b px-set"><svg viewBox="-1.5 -1.5 15 15" shape-rendering="crispEdges" aria-hidden="true">' + ['#..........#', '##........##', '###......###', '############', '############', '##.######.##', '############', '.##########.', '..########..', '...######...', '....#..#....', '.....##.....'].map((row, y) => row.split('').map((ch, x) => ch === '#' ? '<rect class="px" x="' + x + '" y="' + y + '" width="1.02" height="1.02"/>' : '').join('')).join('') + '</svg></div>';
function isNerd() { return root.getAttribute('data-theme') === 'nerd'; }
function curSet() { return S.set !== 'auto' ? S.set : root.getAttribute('data-theme') === 'nerd' ? 'pixel' : 'classic'; }
function pieceHtml(p) {
  const k = Math.abs(p), c = p > 0 ? 'w' : 'b', set = curSet();
  if (set === 'pixel') return '<div class="pc ' + c + ' px-set"><svg viewBox="-1.5 -1.5 15 15" shape-rendering="crispEdges" aria-hidden="true">' + PIX[k] + '</svg></div>';
  if (set === 'letters') return '<div class="pc ' + c + '"><svg viewBox="0 0 100 100" aria-hidden="true"><text class="tx" x="50" y="77" text-anchor="middle">' + (p > 0 ? ' PNBRQK' : ' pnbrqk')[k] + '</text></svg></div>';
  return '<div class="pc ' + c + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + CLASSIC[k] + '</svg></div>';
}

/* ---------- State ---------- */
const DEF = { lang: (navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en', opp: 'cpu', level: 3, color: 'w', clk: '10+0', min: 10, inc: 0, sound: true, dots: true, evalbar: false, queen: false, blind: false, coach: false, gone: true, level2: 5, think: 0, arrow: true, threat: false, secret: false, custom: false, cd: 6, ct: 20, cn: 0, cr: 0, cb: 30, set: 'auto', hd: 1, hc: 1, stats: {} };
let S = Object.assign({}, DEF), G = null, LM = [];
let animMs = 200, coaching = false, coachEl = null, ready = false, sel = -1, drag = null, near = -1, ghost = null, promoEl = null, thinking = false, turnSeq = 0, hint = null, pre = null, evalW = null, cpuScore = null;
const clock = { t: [0, 0], last: performance.now(), paused: false };

function buildGame(o) {
  if (!E.setFen(o.f || START)) return null;
  const base = o.clockOn ? o.min * 60000 : 0, ts = o.ts || [];
  const plies = [{ fen: E.fen(), m: 0, san: '', u: '', t: ts[0] ? ts[0].slice() : [base, base] }];
  const us = o.us || [];
  for (let i = 0; i < us.length; i++) {
    const m = E.fromUci(us[i]); if (!m) break;
    const san = E.san(m); E.make(m);
    plies.push({ fen: E.fen(), m, san, u: us[i].toLowerCase(), t: ts[i + 1] ? ts[i + 1].slice() : plies[i].t.slice() });
  }
  const n = plies.length - 1;
  return { plies, cur: Math.max(0, Math.min(o.cur == null ? n : o.cur, n)), opp: o.opp === 'human' ? 'human' : o.opp === 'demo' ? 'demo' : 'cpu', human: o.human === -1 ? -1 : 1, clockOn: !!o.clockOn, min: o.min || 10, inc: o.inc || 0,
    over: o.over && plies.length === (o.us || []).length + 1 ? o.over : null, hints: o.hints || 0, hinted: o.hinted || [], id: o.id || Date.now(), counted: !!o.counted, flip: !!o.flip, shared: !!o.shared };
}
function pack() {
  return { f: G.plies[0].fen === START ? '' : G.plies[0].fen, us: G.plies.slice(1).map(p => p.u), ts: G.plies.map(p => [Math.round(p.t[0]), Math.round(p.t[1])]), cur: G.cur, opp: G.opp, human: G.human,
    clockOn: G.clockOn, min: G.min, inc: G.inc, over: G.over, hints: G.hints, hinted: G.hinted, id: G.id, counted: G.counted, flip: G.flip, shared: G.shared };
}
function save() { try { if (G.cur === G.plies.length - 1) G.plies[G.cur].t = clock.t.slice(); localStorage.setItem(LS, JSON.stringify({ S, G: pack() })); } catch (e) {} }
function last() { return G.plies.length - 1; }
function sideAt(i) { return G.plies[i].fen.split(' ')[1] === 'w' ? 1 : -1; }
function humanTurn(i) { return G.opp !== 'cpu' || sideAt(i) === G.human; }
function cpuToMove() { return G.opp === 'demo' || (G.opp === 'cpu' && E.side() !== G.human); }
function maxLv() { return S.secret && isNerd() ? 7 : 6; }
function lvFor(s) { return Math.min(G.opp === 'demo' && s === -1 ? S.level2 : S.level, maxLv()); }
function useCustom(s) { return S.custom && isNerd() && !(G.opp === 'demo' && s === -1); }
function specFor(s) { return useCustom(s) ? { depth: S.cd, time: S.ct * 100, noise: S.cn, rand: S.cr / 100, bold: S.cb, book: S.cn < 60 && S.cr < 10 ? 1 : 0 } : LEVELS[lvFor(s)]; }
function lvLabel(s) { return useCustom(s) ? t('custom7') : t('lv')[lvFor(s)]; }
function statKey() { return useCustom(1) ? 'c' : lvFor(1); }
function load() { E.setFen(G.plies[G.cur].fen); LM = E.legal(); }
function canMove() { return LM.length && !cpuToMove() && !clock.paused && !promoEl && !coaching && (G.cur < last() || !G.over); }
function colName(s) { return s === 1 ? t('white') : t('black'); }

function judge() {
  if (G.cur !== last() || G.over) return;
  if (!LM.length) { G.over = E.inCheck() ? { r: E.side() === 1 ? '0-1' : '1-0', why: 'mate' } : { r: '1/2-1/2', why: 'stale' }; return; }
  if (E.half() >= 100) { G.over = { r: '1/2-1/2', why: 'fifty' }; return; }
  const key = f => f.split(' ').slice(0, 4).join(' '), k = key(G.plies[G.cur].fen);
  if (G.plies.filter(p => key(p.fen) === k).length >= 3) { G.over = { r: '1/2-1/2', why: 'rep' }; return; }
  const rest = G.plies[G.cur].fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').replace(/k/gi, '');
  if (!rest || (rest.length === 1 && /[nb]/i.test(rest))) G.over = { r: '1/2-1/2', why: 'mat' };
}

/* ---------- Engine jobs (Worker, with a same-thread fallback) ---------- */
const WSRC = 'var E=(' + SlyEngine.toString() + ')();onmessage=function(e){var q=e.data;E.setFen(q.fen);for(var i=0;i<q.moves.length;i++)E.make(q.moves[i]);var lines=[],ex=[];for(var k=0;k<q.multi;k++){var r=E.think({depth:q.opts.depth,time:q.opts.time?(k?q.opts.time/2:q.opts.time):0,noise:q.opts.noise,rand:q.opts.rand,bold:q.opts.bold,exclude:ex,onInfo:k?null:function(x){postMessage({id:q.id,info:x});},onRoot:(k||!q.opts.tree)?null:function(d,m,s,b){postMessage({id:q.id,root:[d,m,s,b]});}});if(!r)break;lines.push(r);ex.push(r.move);}postMessage({id:q.id,lines:lines});};';
let worker = null, wurl = null, job = null, jid = 0, noWorker = false, syncE = null;
function mkWorker() {
  if (noWorker) return null;
  try {
    wurl = wurl || URL.createObjectURL(new Blob([WSRC], { type: 'text/javascript' }));
    const w = new Worker(wurl);
    w.onmessage = e => { const d = e.data; if (!job || d.id !== job.id) return; if (d.root) { if (job.onRoot) job.onRoot(d.root); return; } if (d.info) { if (job.onInfo) job.onInfo(d.info); return; } const j = job; job = null; j.cb(d); };
    w.onerror = () => { noWorker = true; worker = null; log('worker blocked, using main thread'); if (job) runSync(job); };
    return w;
  } catch (e) { noWorker = true; return null; }
}
function runSync(j) {
  setTimeout(() => {
    if (job !== j) return;
    const X = syncE || (syncE = SlyEngine()), q = j.q, lines = [], ex = [];
    X.setFen(q.fen); for (const m of q.moves) X.make(m);
    for (let k = 0; k < q.multi; k++) { const r = X.think({ depth: Math.min(q.opts.depth || 6, 6), time: q.opts.time ? Math.min(q.opts.time, 1500) / (k ? 2 : 1) : 0, noise: q.opts.noise, rand: q.opts.rand, bold: q.opts.bold, exclude: ex, onInfo: k ? null : j.onInfo }); if (!r) break; lines.push(r); ex.push(r.move); }
    job = null; j.cb({ lines });
  }, 40);
}
function cancelJob() { if (job) { job = null; if (worker) { worker.terminate(); worker = null; } } }
function ask(opts, multi, cb, onInfo, upto) {
  cancelJob();
  const id = ++jid, n = upto == null ? G.cur : upto;
  job = { id, cb, onInfo, onRoot: opts.tree ? treeRoot : null, q: { id, fen: G.plies[0].fen, moves: G.plies.slice(1, n + 1).map(p => p.m), opts, multi } };
  log('> position ' + G.plies[n].fen); log('> go depth ' + (opts.depth || '-') + (opts.time ? ' movetime ' + Math.round(opts.time) : '') + (opts.noise ? ' noise ' + opts.noise : '') + (multi > 1 ? ' multipv ' + multi : ''));
  if (!worker) worker = mkWorker();
  if (worker) worker.postMessage(job.q); else runSync(job);
}

/* ---------- Nerd log ---------- */
const logLines = [];
function log(s) { logLines.push(s); if (logLines.length > 70) logLines.shift(); const el = $('#term'); el.textContent = logLines.join('\n'); el.scrollTop = el.scrollHeight; }
function fmtScore(s) { if (s > E.MATE - 200) return 'M' + Math.ceil((E.MATE - s) / 2); if (s < -E.MATE + 200) return '-M' + Math.ceil((E.MATE + s) / 2); return (s > 0 ? '+' : '') + (s / 100).toFixed(1); }
function logInfo(r) { log('info depth ' + r.depth + ' score ' + fmtScore(r.score) + ' nodes ' + r.nodes + ' nps ' + (r.ms ? Math.round(r.nodes / r.ms) + 'k' : '-') + ' pv ' + r.pv.slice(0, 8).map(E.uci).join(' ')); }

/* ---------- Search tree (nerd mode): what the engine tries at the root, and what it throws away ---------- */
let tree = null, treeRaf = 0;
function treeStart() { tree = isNerd() ? { d: 0, rows: [], san: {}, pv: '' } : null; return !!tree; }
function treeRoot(a) {
  if (!tree) return;
  if (a[0] !== tree.d) { tree.d = a[0]; tree.rows = []; }
  const m = a[1]; let n = tree.san[m];
  if (!n) n = tree.san[m] = E.legal().indexOf(m) >= 0 ? sanLang(E.san(m)) : E.uci(m);
  if (a[3]) tree.rows.forEach(r => { if (r.b) { r.b = false; r.old = true; } });
  tree.rows.push({ n, s: a[2], b: a[3] });
  if (!treeRaf) treeRaf = requestAnimationFrame(drawTree);
}
function treeInfo(r) { logInfo(r); if (tree) { tree.pv = pvSan(r.pv, 7).slice(1).join(' '); if (!treeRaf) treeRaf = requestAnimationFrame(drawTree); } }
function drawTree() {
  treeRaf = 0; const el = $('#tree');
  if (!tree || !tree.rows.length) { el.textContent = t('trIdle'); return; }
  const rows = tree.rows.slice().sort((x, y) => (y.b ? 1 : 0) - (x.b ? 1 : 0)).slice(0, 18); let o = t('trDepth') + ' ' + tree.d + ' · ' + tree.rows.length + '\n';
  rows.forEach((r, i) => {
    const lastRow = i === rows.length - 1;
    o += (lastRow ? '└─ ' : '├─ ') + (r.n + '       ').slice(0, 8) + (r.b ? fmtScore(r.s) + '  ◀ ' + t('trBest') : r.old ? fmtScore(r.s) + '  ' + t('trOld') : '✗ ' + t('trCut')) + '\n';
    if (r.b && tree.pv) o += (lastRow ? '   ' : '│  ') + '└─ ' + tree.pv + '\n';
  });
  el.textContent = o;
}

/* ---------- Computer ---------- */
function seqStr(n) { return G.plies.slice(1, n + 1).map(p => p.u).join(' '); }
function bookMove() {
  if (G.plies[0].fen !== START || G.cur > 12) return 0;
  const s = seqStr(G.cur), p = s ? s + ' ' : '', c = [];
  for (const o of OPEN) if (o[3] && o[2].length > p.length && o[2].indexOf(p) === 0) c.push(o[2].slice(p.length).split(' ')[0]);
  return c.length ? E.fromUci(c[Math.random() * c.length | 0]) : 0;
}
function openingName() {
  if (G.plies[0].fen !== START) return '';
  const s = seqStr(G.cur) + ' '; let best = null;
  for (const o of OPEN) if (s.indexOf(o[2] + ' ') === 0 && (!best || o[2].length > best[2].length)) best = o;
  return best ? best[S.lang === 'nl' ? 0 : 1] : '';
}
function timeFor(L) {
  if (!L.time) return 0; let x = L.time;
  if (G.clockOn) x = Math.min(x, Math.max(80, clock.t[E.side() === 1 ? 0 : 1] / 30 + G.inc * 600));
  return x;
}
function cpuTurn() {
  const seq = turnSeq, L = specFor(E.side()), t0 = performance.now();
  const want = S.think ? (G.clockOn ? Math.min(S.think * 1000, Math.max(80, clock.t[E.side() === 1 ? 0 : 1] / 30 + G.inc * 600)) : S.think * 1000) : 0;
  thinking = true; renderStatus();
  const play = (m, score) => setTimeout(() => {
    if (seq !== turnSeq) return;
    thinking = false;
    if (score != null) { cpuScore = score; setEval(E.side() === 1 ? score : -score); }
    log('bestmove ' + E.uci(m)); doMove(m, 'cpu');
  }, Math.max(0, (want || (G.opp === 'demo' ? 800 : 450)) - (performance.now() - t0)));
  const bm = L.book ? bookMove() : 0;
  if (bm) { log('> book'); return play(bm, null); }
  ask({ depth: L.depth, time: L.noise ? 0 : want || timeFor(L), noise: L.noise, rand: L.rand, bold: L.bold, tree: treeStart() }, 1, r => { if (seq !== turnSeq) return; const ln = r.lines[0]; if (!ln) { thinking = false; return; } if (L.noise) logInfo(ln); play(ln.move, ln.random ? null : ln.score); }, treeInfo);
}
function bgEval() {
  if ((!S.evalbar && !S.coach) || !LM.length) return;
  const seq = turnSeq;
  ask({ depth: 10, time: 700 }, 1, r => { if (seq !== turnSeq || !r.lines[0]) return; pre = { seq, lines: r.lines }; setEval(E.side() === 1 ? r.lines[0].score : -r.lines[0].score); });
}
function next() {
  if (G.cur !== last() || G.over) { if (S.evalbar && !G.over) bgEval(); return; }
  if (cpuToMove()) { if (!clock.paused) cpuTurn(); } else bgEval();
}

/* ---------- Moves and navigation ---------- */
function doMove(m, how) {
  const sBest = pre && pre.seq === turnSeq && pre.lines[0] ? pre.lines[0].score : null;
  G.an = null; turnSeq++; cancelJob(); thinking = false;
  if (G.cur < last()) { G.plies.length = G.cur + 1; G.over = null; }
  G.shared = false;
  const mover = E.side() === 1 ? 0 : 1, san = E.san(m), u = E.uci(m);
  E.make(m);
  if (G.clockOn && G.plies.length > 1) clock.t[mover] += G.inc * 1000;
  G.plies.push({ fen: E.fen(), m, san, u, t: clock.t.slice() }); G.cur++;
  hint = null; pre = null; sel = -1; near = -1; clock.last = performance.now();
  load(); judge();
  sfx(G.over ? (G.over.why === 'mate' ? 'mate' : 'end') : E.inCheck() ? 'check' : (m >>> 20) ? 'cap' : 'move');
  if (isNerd()) { const j = G.over && G.over.why === 'mate' ? (G.cur <= 4 ? 'jFool' : G.cur <= 8 && /^Qx?[fh][27]#$/.test(G.plies[G.cur].san) ? 'jScholar' : '') : ((m >> 17) & 7) === 1 && !G.jEp ? (G.jEp = 1, 'jEp') : ((m >> 14) & 7) && ((m >> 14) & 7) !== 5 ? 'jUnder' : ''; if (j) toast(t(j)); }
  animMs = how === 'cpu' ? 450 : 200; render(how === 'drag' ? 0 : m); save();
  if (G.over) finish(); else if (how !== 'cpu' && S.coach) coach(sBest); else next();
}
function gotoPly(i) {
  if (i === G.cur || i < 0 || i > last()) return;
  turnSeq++; cancelJob(); thinking = false; closePromo(); closeCoach(); coaching = false;
  if (G.opp === 'demo' && i < last() && !G.over) clock.paused = true;
  G.cur = i; clock.t = G.plies[i].t.slice(); clock.last = performance.now();
  hint = null; pre = null; sel = -1; if (i < last()) evalW = null;
  load(); render(0); save(); next();
}
function undo() { let i = G.cur - 1; while (i > 0 && !humanTurn(i)) i--; gotoPly(Math.max(0, i)); }
function redo() { let i = G.cur + 1; while (i < last() && !humanTurn(i)) i++; gotoPly(Math.min(i, last())); }
function finish() {
  cancelJob(); thinking = false;
  if (G.opp === 'cpu' && !G.counted) {
    G.counted = true;
    const k = statKey(), st = S.stats[k] || (S.stats[k] = { w: 0, d: 0, l: 0 });
    if (G.over.r === '1/2-1/2') st.d++; else if ((G.over.r === '1-0') === (G.human === 1)) { st.w++; if (k === 6 && isNerd() && !S.secret) { S.secret = true; renderSettings(); toast(t('unlock')); } } else st.l++;
  }
  save(); render(0);
}
function newGame(o) {
  turnSeq++; cancelJob(); thinking = false; closePromo();
  const clockOn = S.clk !== 'off', mi = S.clk === 'custom' ? [S.min, S.inc] : clockOn ? S.clk.split('+').map(Number) : [10, 0];
  const human = S.color === 'r' ? (Math.random() < 0.5 ? 1 : -1) : S.color === 'b' ? -1 : 1;
  const g = buildGame(Object.assign({ opp: S.opp, human, clockOn, min: mi[0], inc: mi[1], flip: S.opp === 'cpu' && human === -1 }, o || {}));
  if (!g) return false;
  G = g; startGame(); return true;
}
function startGame() {
  closeCoach(); coaching = false;
  clock.t = G.plies[G.cur].t.slice(); clock.paused = (G.clockOn || G.opp === 'demo') && G.plies.length > 1 && !G.over; clock.last = performance.now();
  hint = null; pre = null; sel = -1; evalW = null; cpuScore = null;
  load(); judge(); ready = true; render(0); save();
  if (!clock.paused) next();
}

/* ---------- Clock ---------- */
function clockRunning() { return G.clockOn && !G.over && G.cur === last() && G.plies.length > 1 && !clock.paused && !coaching; }
function fmtClock(ms) {
  if (ms < 0) ms = 0;
  if (ms < 20000) return (Math.floor(ms / 100) / 10).toFixed(1);
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = String(s % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + ss : m + ':' + ss;
}
function drawClocks() {
  const bot = G.flip ? -1 : 1;
  [['#barBot', bot], ['#barTop', -bot]].forEach(([id, s]) => {
    const el = $(id + ' .clk'); el.hidden = !G.clockOn; if (!G.clockOn) return;
    const ms = clock.t[s === 1 ? 0 : 1]; el.textContent = fmtClock(ms);
    el.classList.toggle('act', clockRunning() && E.side() === s); el.classList.toggle('low', ms < 20000 && E.side() === s && clockRunning());
  });
}
setInterval(() => {
  const now = performance.now();
  if (G && clockRunning()) {
    const i = E.side() === 1 ? 0 : 1; clock.t[i] -= now - clock.last;
    if (clock.t[i] <= 0) {
      clock.t[i] = 0; turnSeq++;
      const other = G.plies[G.cur].fen.split(' ')[0].replace(i === 0 ? /[^a-z]/g : /[^A-Z]/g, '');
      G.over = other.length <= 1 ? { r: '1/2-1/2', why: 'mat' } : { r: i === 0 ? '0-1' : '1-0', why: 'time' };
      sfx('end'); finish();
    }
    drawClocks();
  }
  clock.last = now;
}, 100);

/* ---------- Blunder coach: after your move, before the reply, compare it with the best move ---------- */
function closeCoach() { if (coachEl) { coachEl.remove(); coachEl = null; } }
function coach(sBest) {
  const seq = turnSeq; coaching = true; renderStatus();
  const done = () => { closeCoach(); coaching = false; renderStatus(); paintMarks(); next(); };
  const verdict = (best, a) => {
    if (seq !== turnSeq) return;
    const mine = -a.score, loss = Math.min(best, 1500) - mine, mated = mine < -E.MATE + 200 && best > -E.MATE + 200;
    if (!mated && loss < 150) return done();
    coachEl = document.createElement('div'); coachEl.className = 'coach';
    const reply = E.legal().indexOf(a.move) >= 0 ? ' ' + t('coachReply', { m: '<b>' + sanLang(E.san(a.move)) + '</b>' }) : '';
    coachEl.innerHTML = '<p>' + (mated ? t('coachMate') : t('coachWarn', { w: t('cw')[loss >= 800 ? 3 : loss >= 450 ? 2 : loss >= 250 ? 1 : 0] })) + reply + '</p><div class="row"><button type="button" class="btn primary">' + t('coachBack') + '</button><button type="button" class="btn">' + t('coachGo') + '</button></div>';
    coachEl.addEventListener('pointerdown', e => e.stopPropagation());
    const bs = coachEl.querySelectorAll('button');
    bs[0].onclick = () => { const i = G.cur - 1; gotoPly(i); G.plies.length = i + 1; G.over = null; render(0); save(); next(); };
    bs[1].onclick = done;
    board.appendChild(coachEl); bs[0].focus();
    if (reply) arrows.innerHTML = arrow(a.move & 127, (a.move >> 7) & 127, 'var(--bad)', false, '', 0.9);
    sfx('check');
  };
  ask({ depth: 8, time: 450 }, 1, rA => {
    if (seq !== turnSeq) return;
    const a = rA.lines[0]; if (!a) return done();
    if (sBest != null) return verdict(sBest, a);
    ask({ depth: 8, time: 450 }, 1, rB => { if (seq !== turnSeq) return; const b = rB.lines[0]; if (!b) return done(); verdict(b.score, a); }, null, G.cur - 1);
  });
}

/* ---------- Analysis after the game ---------- */
function plyLabel(k) {
  const no = (+G.plies[0].fen.split(' ')[5] || 1) + Math.floor((k - 1 + (sideAt(0) === -1 ? 1 : 0)) / 2);
  return no + (sideAt(k - 1) === 1 ? '. ' : '... ') + sanLang(G.plies[k].san);
}
function analyse() {
  if (!G.over || job) return;
  const seq = turnSeq, n = last(), V = [], BM = [], X = SlyEngine(), out = $('#anOut'); let i = 0;
  const clip = v => Math.max(-1500, Math.min(1500, v));
  const fin = () => {
    const loss = [0]; for (let k = 1; k <= n; k++) loss[k] = Math.max(0, clip(V[k - 1]) + clip(V[k]));
    const rows = (G.opp === 'cpu' ? [G.human] : [1, -1]).map(sd => {
      let worst = 0, best = 0, bg = -1e9, low = 0, bl = 0, mi = 0, sum = 0, cnt = 0, okN = 0;
      for (let k = 1; k <= n; k++) {
        if (sideAt(k - 1) !== sd) continue;
        cnt++; sum += loss[k]; if (loss[k] < 50) okN++; if (loss[k] >= 200) bl++; else if (loss[k] >= 90) mi++;
        if (loss[k] >= 50 && (!worst || loss[k] > loss[worst])) worst = k;
        if (!low || loss[k] < loss[low]) low = k;
        const gain = -clip(V[k]) - (k >= 3 ? -clip(V[k - 2]) : 0);
        if (loss[k] <= 30 && gain > bg) { bg = gain; best = k; }
      }
      let better = '';
      if (worst && BM[worst - 1] && BM[worst - 1] !== G.plies[worst].m) { X.setFen(G.plies[worst - 1].fen); better = X.san(BM[worst - 1]); }
      return { sd, best: best || low, worst, better, bl, mi, avg: cnt ? sum / cnt : 0, ftr: cnt ? Math.round(100 * okN / cnt) : 100 };
    });
    G.an = { loss, rows }; renderMoves();
  };
  const step = () => {
    if (seq !== turnSeq) { out.textContent = ''; return; }
    if (i > n) return fin();
    out.textContent = t('anBusy', { a: i, b: n });
    ask({ depth: 8, time: 300 }, 1, r => {
      if (seq !== turnSeq) return;
      const l = r.lines[0];
      if (l) { V[i] = l.score; BM[i] = l.move; } else { X.setFen(G.plies[i].fen); V[i] = X.inCheck() ? -E.MATE : 0; BM[i] = 0; }
      i++; step();
    }, null, i);
  };
  step();
}
function renderAnalysis() {
  const out = $('#anOut'); $('#bAnalyse').hidden = !G.over;
  if (!G.an) { if (!job) out.textContent = ''; return; }
  out.innerHTML = G.an.rows.map(r => '<div class="an"><b>' + (G.opp === 'cpu' ? t('anYou') : colName(r.sd)) + '</b>'
    + (r.best ? '<a data-i="' + r.best + '" href="#">' + t('anBest') + ': <span>' + plyLabel(r.best) + '</span></a>' : '')
    + (r.worst ? '<a data-i="' + r.worst + '" href="#">' + t(isNerd() ? 'anRoot' : 'anWorst') + ': <span>' + plyLabel(r.worst) + (G.an.loss[r.worst] >= 200 ? '??' : '?') + '</span> ' + t('anCost', { x: (G.an.loss[r.worst] / 100).toFixed(1) }) + (r.better ? ', ' + t('anBetter', { m: sanLang(r.better) }) : '') + '</a>' : '<span>' + t('anNone') + '</span>')
    + '<small>' + t('anSum', { f: r.ftr, b: r.bl, m: r.mi, x: (r.avg / 100).toFixed(2) }) + '</small></div>').join('');
}

/* ---------- Sound (synthesised, no files) ---------- */
let ac = null;
function sfx(kind) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const tone = (f, at, d, type, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime + at); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + d); o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + at); o.stop(ac.currentTime + at + d + 0.02); };
    if (isNerd()) {   // 8-bit: square waves and a little tune at checkmate
      const sq = (f, at, d) => tone(f, at, d, 'square', 0.05);
      if (kind === 'move') sq(523, 0, 0.04);
      else if (kind === 'cap') { sq(196, 0, 0.05); sq(131, 0.05, 0.08); }
      else if (kind === 'check') { sq(784, 0, 0.05); sq(1047, 0.06, 0.05); sq(1319, 0.12, 0.09); }
      else if (kind === 'mate') [523, 659, 784, 1047, 784, 1047, 1319, 1568].forEach((f, i) => sq(f, i * 0.1, i === 7 ? 0.35 : 0.09));
      else if (kind === 'end') [392, 330, 262].forEach((f, i) => sq(f, i * 0.14, 0.13));
      return;
    }
    if (kind === 'mate') kind = 'end';
    if (kind === 'move') tone(240, 0, 0.07, 'triangle', 0.12);
    else if (kind === 'cap') { tone(150, 0, 0.09, 'square', 0.06); tone(95, 0.03, 0.1, 'triangle', 0.12); }
    else if (kind === 'check') { tone(660, 0, 0.08, 'triangle', 0.1); tone(880, 0.09, 0.12, 'triangle', 0.1); }
    else if (kind === 'end') { tone(523, 0, 0.14, 'triangle', 0.1); tone(659, 0.14, 0.14, 'triangle', 0.1); tone(784, 0.28, 0.3, 'triangle', 0.1); }
  } catch (e) {}
}

/* ---------- Board ---------- */
const board = $('#board'), sqEl = [];
for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
  const s = r * 16 + f, el = document.createElement('div');
  el.className = 'sq' + ((r + f) % 2 === 0 ? ' d' : ''); el.dataset.sq = s; el.setAttribute('role', 'gridcell'); el.tabIndex = -1;
  el.innerHTML = '<span class="co f"></span><span class="co r"></span><span class="ph"></span>';
  sqEl[s] = el; board.appendChild(el);
}
sqEl[4].tabIndex = 0;
const arrows = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
arrows.setAttribute('class', 'arrows'); arrows.setAttribute('viewBox', '0 0 800 800'); arrows.setAttribute('aria-hidden', 'true'); board.appendChild(arrows);
const veil = document.createElement('div'); veil.className = 'veil'; veil.hidden = true; board.appendChild(veil);

function disp(sq) { const f = sq & 7, r = sq >> 4; return [G.flip ? 7 - f : f, G.flip ? r : 7 - r]; }
function paintMarks() {
  const lm = G.plies[G.cur].m, lf = lm ? lm & 127 : -1, lt = lm ? (lm >> 7) & 127 : -1, chk = LM && E.inCheck() ? (E.side() === 1 ? 6 : -6) : 0, can = canMove();
  const tg = {}; if (sel >= 0 && S.dots) for (const m of LM) if ((m & 127) === sel) tg[(m >> 7) & 127] = (m >>> 20) ? 2 : 1;
  const th = S.threat && isNerd();
  const hp = {}; if (hint && hint.lines && S.hd === 1) hint.lines.slice(0, S.hc).forEach(l => { hp[l.move & 127] = 1; });
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; }
    const el = sqEl[s], p = E.at(s), c = el.classList;
    c.toggle('last', s === lf || s === lt); c.toggle('sel', s === sel); c.toggle('chk', chk !== 0 && p === chk);
    c.toggle('tgt', !!tg[s]); c.toggle('cap', tg[s] === 2); c.toggle('near', s === near); c.toggle('own', can && p * E.side() > 0); c.toggle('hintp', !!hp[s]); c.toggle('xsq', !!(expl && expl.x && expl.x[s])); c.toggle('thw', th && E.attacked(s, 1)); c.toggle('thb', th && E.attacked(s, -1));
  }
}
function renderBoard(anim) {
  const files = 'abcdefgh';
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; }
    const el = sqEl[s], p = E.at(s), d = disp(s);
    el.style.gridColumn = d[0] + 1; el.style.gridRow = d[1] + 1;
    el.children[0].textContent = d[1] === 7 ? files[s & 7] : ''; el.children[1].textContent = d[0] === 0 ? (s >> 4) + 1 : '';
    el.children[2].innerHTML = p ? pieceHtml(p) : '';
    el.setAttribute('aria-label', E.sqName(s) + (p ? ', ' + colName(p > 0 ? 1 : -1).toLowerCase() + ' ' + t('pieces')[Math.abs(p)] : ''));
    el.classList.remove('lift');
  }
  paintMarks();
  if (anim && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const list = [[anim & 127, (anim >> 7) & 127]];
    if (((anim >> 17) & 7) === 2) { const to = (anim >> 7) & 127; list.push(to > (anim & 127) ? [to + 1, to - 1] : [to - 2, to + 1]); }
    const sz = board.clientWidth / 8;
    for (const [a, b] of list) {
      const pc = sqEl[b].children[2].firstChild; if (!pc) continue;
      const da = disp(a), db = disp(b);
      pc.style.transform = 'translate(' + (da[0] - db[0]) * sz + 'px,' + (da[1] - db[1]) * sz + 'px)'; sqEl[b].style.zIndex = 4;
      pc.getBoundingClientRect(); pc.style.transition = 'transform ' + animMs + 'ms ease-out'; pc.style.transform = '';
      setTimeout(() => { sqEl[b].style.zIndex = ''; }, animMs + 30);
    }
  }
}

/* What was just captured: the piece turns red, shrinks to the corner of its square and stays there until the next move.
   Derived from the move itself, so stepping back and forward through the game shows it too. En passant: on the pawn's own square. */
let goneEl = null, goneKey = '';
function drawGone() {
  const ply = G.plies[G.cur], cap = S.gone && ply.m ? ply.m >>> 20 : 0, key = cap ? [G.id, G.cur, ply.u, curSet()].join() : '';
  if (key === goneKey) return;
  const fresh = goneKey.split(',').slice(0, 3).join() !== key.split(',').slice(0, 3).join();
  if (goneEl) goneEl.remove(); goneEl = null; goneKey = key;
  if (!cap) return;
  const to = (ply.m >> 7) & 127, sq = ((ply.m >> 17) & 7) === 1 ? to + 16 * sideAt(G.cur) : to;
  goneEl = document.createElement('span'); goneEl.className = 'gone' + (fresh ? ' new' : ''); goneEl.setAttribute('aria-hidden', 'true');
  goneEl.style.animationDelay = animMs + 'ms'; goneEl.innerHTML = pieceHtml(cap * sideAt(G.cur)); sqEl[sq].appendChild(goneEl);
}

/* Pointer: tap-tap or drag. While dragging, the nearest legal square lights up and the piece snaps to it. */
function sqAt(x, y) {
  const r = board.getBoundingClientRect(), s = r.width / 8, c = Math.floor((x - r.left) / s), w = Math.floor((y - r.top) / s);
  if (c < 0 || c > 7 || w < 0 || w > 7) return -1;
  return (G.flip ? w : 7 - w) * 16 + (G.flip ? 7 - c : c);
}
function clickSq(sq) {
  if (sq < 0 || !canMove()) return false;
  if (E.at(sq) * E.side() > 0) { sel = sel === sq ? -1 : sq; paintMarks(); return true; }
  if (sel >= 0 && LM.some(m => (m & 127) === sel && ((m >> 7) & 127) === sq)) { tryMove(sel, sq, 'click'); return true; }
  sel = -1; paintMarks(); return false;
}
function tryMove(from, to, how) {
  const ms = LM.filter(m => (m & 127) === from && ((m >> 7) & 127) === to);
  if (!ms.length) { paintMarks(); return; }
  if (ms.length === 1) return doMove(ms[0], how);
  if (S.queen) return doMove(ms.find(m => ((m >> 14) & 7) === 5), how);
  promoEl = document.createElement('div'); promoEl.className = 'promo';
  const box = document.createElement('div');
  [5, 4, 3, 2].forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = pieceHtml(k * E.side()); b.setAttribute('aria-label', t('pieces')[k]); b.onclick = ev => { ev.stopPropagation(); closePromo(); doMove(ms.find(m => ((m >> 14) & 7) === k), how); }; box.appendChild(b); });
  promoEl.appendChild(box); promoEl.onclick = () => { closePromo(); sel = -1; renderBoard(0); };
  promoEl.addEventListener('pointerdown', e => e.stopPropagation());
  board.appendChild(promoEl); box.firstChild.focus();
}
function closePromo() { if (promoEl) { promoEl.remove(); promoEl = null; } }
board.addEventListener('pointerdown', e => {
  if (e.button || promoEl) return;
  if (clock.paused) { togglePause(); return; }
  const sq = sqAt(e.clientX, e.clientY); if (sq < 0 || !canMove()) return;
  e.preventDefault();
  if (E.at(sq) * E.side() > 0) {
    const was = sel === sq; sel = sq; near = -1; paintMarks();
    drag = { sq, x: e.clientX, y: e.clientY, moved: false, was, id: e.pointerId, touch: e.pointerType === 'touch' };
    try { board.setPointerCapture(e.pointerId); } catch (_) {}
  } else clickSq(sq);
});
board.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    drag.moved = true; ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = pieceHtml(E.at(drag.sq)); board.appendChild(ghost); sqEl[drag.sq].classList.add('lift');
  }
  const r = board.getBoundingClientRect(), s = r.width / 8, gx = e.clientX, gy = e.clientY - (drag.touch ? s * 0.8 : 0);
  ghost.style.transform = 'translate(' + (gx - r.left - board.clientLeft - s / 2) + 'px,' + (gy - r.top - board.clientTop - s / 2) + 'px) scale(' + (drag.touch ? 1.6 : 1.15) + ')';
  let best = -1, bd = s * 0.95;
  for (const m of LM) {
    if ((m & 127) !== drag.sq) continue;
    const to = (m >> 7) & 127, d = disp(to), dist = Math.hypot(r.left + (d[0] + 0.5) * s - gx, r.top + (d[1] + 0.5) * s - gy);
    if (dist < bd) { bd = dist; best = to; }
  }
  if (best !== near) { near = best; paintMarks(); }
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (ghost) { ghost.remove(); ghost = null; } sqEl[d.sq].classList.remove('lift');
  if (d.moved) { const to = near; near = -1; if (e.type === 'pointerup' && to >= 0) tryMove(d.sq, to, 'drag'); else paintMarks(); }
  else if (d.was) { sel = -1; paintMarks(); }
}
board.addEventListener('pointerup', endDrag); board.addEventListener('pointercancel', endDrag);
board.addEventListener('contextmenu', e => e.preventDefault());
board.addEventListener('keydown', e => {
  const el = e.target.closest('.sq'); if (!el) return;
  const s = +el.dataset.sq, d = disp(s), mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (mv) {
    e.preventDefault(); e.stopPropagation();
    const c = Math.max(0, Math.min(7, d[0] + mv[0])), w = Math.max(0, Math.min(7, d[1] + mv[1])), n = (G.flip ? w : 7 - w) * 16 + (G.flip ? 7 - c : c);
    el.tabIndex = -1; sqEl[n].tabIndex = 0; sqEl[n].focus();
  } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clickSq(s); }
});

/* ---------- Hints ---------- */
function hintOk() { return LM.length && !cpuToMove() && !thinking && (G.cur < last() || !G.over); }
function askHint() {
  if (!hintOk()) { toast(t('hintNone')); return; }
  const need = Math.min(S.hc, LM.length);
  if (hint && !hint.busy && hint.lines.length >= need) { renderHint(); return; }
  if (pre && pre.seq === turnSeq && need === 1) { hint = { lines: pre.lines }; countHint(); renderHint(); return; }
  hint = { busy: true }; renderHint();
  const seq = turnSeq;
  ask({ depth: 12, time: 1200, tree: treeStart() }, need, r => {
    if (seq !== turnSeq) return;
    hint = { lines: r.lines }; countHint();
    if (r.lines[0]) setEval(E.side() === 1 ? r.lines[0].score : -r.lines[0].score);
    renderHint();
  }, treeInfo);
}
function countHint() { if (G.hinted.indexOf(G.cur) < 0) { G.hinted.push(G.cur); G.hints++; save(); } }
function sanLang(s) { return S.lang === 'nl' ? s.replace(/[NBRQ]/g, c => ({ N: 'P', B: 'L', R: 'T', Q: 'D' })[c]) : s; }
function pvSan(pv, n) {
  const out = []; let k = 0;
  for (; k < pv.length && k < n; k++) { if (E.legal().indexOf(pv[k]) < 0) break; out.push(sanLang(E.san(pv[k]))); E.make(pv[k]); }
  while (k--) E.unmake();
  return out;
}
function arrow(from, to, col, dashed, label, op) {
  const a = disp(from), b = disp(to), x1 = a[0] * 100 + 50, y1 = a[1] * 100 + 50, x2 = b[0] * 100 + 50, y2 = b[1] * 100 + 50, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const ex = x2 - ux * 34, ey = y2 - uy * 34, sx = x1 + ux * 22, sy = y1 + uy * 22, w = dashed ? 11 : 16;
  let h = '<g opacity="' + op + '"><line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dashed ? ' stroke-dasharray="4 20"' : '') + '/>';
  h += '<polygon fill="' + col + '" points="' + (x2 - ux * 8) + ',' + (y2 - uy * 8) + ' ' + (ex - uy * 24) + ',' + (ey + ux * 24) + ' ' + (ex + uy * 24) + ',' + (ey - ux * 24) + '"/>';
  if (label) h += '<circle cx="' + sx + '" cy="' + sy + '" r="17" fill="' + col + '"/><text x="' + sx + '" y="' + (sy + 7) + '" text-anchor="middle" font-size="22" font-weight="700" font-family="var(--font-mono)" fill="#fff">' + label + '</text>';
  return h + '</g>';
}
function cpuMoved() { return G.cur > 0 && (G.opp === 'demo' || (G.opp === 'cpu' && sideAt(G.cur - 1) !== G.human)); }
function renderHint() {
  const out = $('#hintOut'); let svg = '', html = '';
  $$('#hintTicks span').forEach((s, i) => s.classList.toggle('on', i + 1 === S.hd));
  $('#hintUsed').textContent = G.hints ? t('hintUsed', { n: G.hints }) : '';
  $('#bHintOff').disabled = !hint;
  if (!hint) html = '<p class="hint">' + t('hintIdle') + '</p>';
  else if (hint.busy) html = t('hintBusy') + '<span class="think"></span>';
  else if (!hint.lines.length) html = t('hintNone');
  else {
    const cols = ['var(--arr1)', 'var(--alt2)', 'var(--alt3)'];
    hint.lines.slice(0, S.hc).forEach((ln, i) => {
      const from = ln.move & 127, n = S.hd === 2 ? 1 : S.hd === 3 ? 2 : 5;
      if (S.hd === 1) { html += '<div class="ln"><i></i><span>' + t('hintPiece', { p: t('pieces')[Math.abs(E.at(from))], s: '<b>' + E.sqName(from) + '</b>' }) + '</span></div>'; return; }
      const sans = pvSan(ln.pv, n);
      html += '<div class="ln"><i></i><b>' + sans.join(' ') + '</b><small>' + fmtScore(ln.score) + '</small></div>';
      const steps = i === 0 ? Math.min(sans.length, n) : 1;
      for (let k = 0; k < steps; k++) svg += arrow(ln.pv[k] & 127, (ln.pv[k] >> 7) & 127, cols[i], k % 2 === 1, steps > 2 ? k + 1 : '', k === 0 ? 0.9 : 0.6);
    });
  }
  if (!svg && S.arrow && cpuMoved() && !coachEl) { const m = G.plies[G.cur].m; svg = arrow(m & 127, (m >> 7) & 127, 'var(--alt2)', false, '', 0.55); }
  out.innerHTML = html; arrows.innerHTML = svg; paintMarks();
}

/* ---------- Evaluation bar ---------- */
function setEval(w) { evalW = w; drawEval(); }
function drawEval() {
  const el = $('#evalbar'); el.hidden = !S.evalbar; if (!S.evalbar) return;
  el.classList.toggle('flip', G.flip);
  const w = evalW == null ? 0 : evalW, pct = w > E.MATE - 200 ? 100 : w < -E.MATE + 200 ? 0 : 50 + 50 * (2 / (1 + Math.exp(-w / 280)) - 1);
  el.firstChild.style.height = pct + '%'; el.lastChild.textContent = evalW == null ? '' : fmtScore(w);
}

/* ---------- Rendering ---------- */
function resultText() {
  const o = G.over, win = o.r === '1-0' ? 1 : -1;
  if (o.why === 'mate') return t('rMate', { c: colName(win) });
  if (o.why === 'time') return t('rTime', { c: colName(win) });
  if (o.why === 'resign') return t('rResign', { l: colName(-win), c: colName(win) });
  return t({ stale: 'rStale', fifty: 'rFifty', rep: 'rRep', mat: 'rMat', agree: 'rAgree' }[o.why]);
}
/* ---------- Why did the game end: written out, and drawn on the board ---------- */
let expl = null;
function attackers(sq, by, skip) {
  const r = [], at = x => (x & 0x88) ? 0 : x === skip ? 0 : E.at(x);
  [by === 1 ? -15 : 15, by === 1 ? -17 : 17].forEach(d => { if (at(sq + d) === by) r.push(sq + d); });
  [33, 31, 18, 14, -33, -31, -18, -14].forEach(d => { if (at(sq + d) === 2 * by) r.push(sq + d); });
  [1, -1, 16, -16, 17, 15, -17, -15].forEach((d, i) => {
    if (at(sq + d) === 6 * by) r.push(sq + d);
    for (let x = sq + d; !(x & 0x88); x += d) { const p = at(x); if (p) { if (p === 5 * by || p === (i < 4 ? 4 : 3) * by) r.push(x); break; } }
  });
  return r;
}
function explain() {
  const o = G.over, side = E.side(), win = o.r === '1-0' ? 1 : -1, res = { html: '', x: {}, arr: [] };
  const on = q => t('xOn', { p: t('thePc')[Math.abs(E.at(q))], s: E.sqName(q) }), list = a => a.slice(0, 3).map(on).join(', ').replace(/, ([^,]*)$/, t('xAnd') + '$1');
  const board = (o.why === 'mate' && E.inCheck()) || (o.why === 'stale' && !E.inCheck() && !LM.length);
  if (!board) { res.html = '<p>' + t({ mate: 'xMateEnd', stale: 'xStaleEnd', fifty: 'xFifty', rep: 'xRep', mat: 'xMat', time: 'xTime', resign: 'xResign', agree: 'xAgree' }[o.why], { l: colName(-win), c: colName(side) }) + '</p>'; return res; }
  let k = -1, own = 0; for (let q = 0; q < 120; q++) { if (q & 0x88) { q += 7; continue; } if (E.at(q) === 6 * side) k = q; if (E.at(q) * side > 0) own++; }
  const chk = attackers(k, -side); chk.forEach(c => res.arr.push([c, k, 1]));
  let li = '';
  [16, 17, 1, -15, -16, -17, -1, 15].forEach(d => {
    const q = k + d; if (q & 0x88) return; const p = E.at(q); let why;
    if (p * side > 0) why = t('xOwn');
    else {
      const a = attackers(q, -side, k), seen = attackers(q, -side), ray = a.filter(c => chk.indexOf(c) >= 0 && seen.indexOf(c) < 0);
      if (!a.length) return;
      why = ray.length ? t('xLine', { a: list(ray) }) : t(p ? 'xProt' : 'xAtt', { a: list(a) });
      res.arr.push([ray[0] != null ? ray[0] : a[0], q, 0]);
    }
    res.x[q] = 1; li += '<li><b>' + E.sqName(q) + '</b>: ' + why + '</li>';
  });
  res.html = '<p>' + t(o.why === 'mate' ? 'xMate' : 'xStale', { c: colName(side), a: list(chk), k: E.sqName(k) }) + '</p><ul>' + li + '</ul>' + (o.why === 'mate' || own > 1 ? '<p>' + t(o.why === 'mate' ? 'xMateEnd' : 'xStaleEnd', { c: colName(side).toLowerCase() }) + '</p>' : '');
  return res;
}
function drawExplain() {
  const el = $('#explain'); el.hidden = !expl; $('#bWhy').setAttribute('aria-expanded', !!expl);
  if (!expl) return;
  expl = explain(); el.innerHTML = expl.html;
  arrows.innerHTML = expl.arr.map(a => a[2] ? arrow(a[0], a[1], 'var(--bad)', false, '', 0.95) : arrow(a[0], a[1], 'var(--arr1)', true, '', 0.8)).join('');
  paintMarks();
}
function toggleExplain() { const was = expl; expl = expl ? null : {}; drawExplain(); if (was) { paintMarks(); renderHint(); } else $('#explain').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
function renderStatus() {
  const st = $('#status'), tx = $('#statusText'), sub = $('#statusSub'), atEnd = G.cur === last();
  st.classList.toggle('end', !!G.over && atEnd);
  if (G.over && atEnd) {
    tx.textContent = resultText();
    sub.textContent = G.shared ? G.over.r : G.opp === 'cpu' ? (G.over.r === '1/2-1/2' ? t('itsDraw') : (G.over.r === '1-0') === (G.human === 1) ? t('youWin') : t('youLose')) : G.over.r;
  } else {
    if (coaching) tx.innerHTML = t('coachBusy') + '<span class="think"></span>';
    else if (thinking) tx.innerHTML = t('thinking') + '<span class="think"></span>';
    else tx.textContent = (E.inCheck() ? t('check') + ' ' : '') + (G.opp === 'cpu' && !cpuToMove() ? t('yourMove') + ' (' + colName(E.side()).toLowerCase() + ')' : t('toMove', { c: colName(E.side()) }));
    sub.textContent = G.shared ? t('sharedGame') : !atEnd ? t('browsing', { a: G.cur, b: last() }) : root.getAttribute('data-theme') === 'nerd' && curSet() === 'pixel' ? t('nerdCol') : cpuMoved() ? t('cpuPlayed', { m: sanLang(G.plies[G.cur].san), a: G.plies[G.cur].u.slice(0, 2), b: G.plies[G.cur].u.slice(2, 4) }) : G.cur ? t('moveNo', { n: Math.ceil(G.cur / 2) }) : '';
  }
  $('#bWhy').hidden = !(G.over && atEnd); if (!(G.over && atEnd) && expl) { expl = null; $('#explain').hidden = true; }
  $('#bShare').hidden = !(G.over && atEnd) || G.shared; board.classList.toggle('blind', S.blind);
  veil.hidden = !clock.paused; veil.textContent = t('paused');
  $('#bUndo').disabled = $('#bFirst').disabled = G.cur === 0; $('#bRedo').disabled = $('#bLast').disabled = atEnd;
  $('#bHint').disabled = $('#bHint2').disabled = !hintOk();
  $('#bPause').disabled = !(G.clockOn || G.opp === 'demo') || !!G.over || (G.opp !== 'demo' && G.plies.length < 2); $('#bPause i').textContent = clock.paused ? t('resume') : t('pause'); $('#bPause').classList.toggle('on', clock.paused);
  $('#bResign').disabled = $('#bDraw').disabled = G.opp === 'demo' || !!G.over || !atEnd || G.plies.length < 2;
}
function renderBars() {
  const cnt = {}; for (const ch of G.plies[G.cur].fen.split(' ')[0]) if (/[a-z]/i.test(ch)) cnt[ch] = (cnt[ch] || 0) + 1;
  const V = { p: 1, n: 3, b: 3, r: 5, q: 9 }, I = { p: 8, n: 2, b: 2, r: 2, q: 1 }, K = { p: 1, n: 2, b: 3, r: 4, q: 5 };
  let mat = 0; for (const k in V) mat += V[k] * ((cnt[k.toUpperCase()] || 0) - (cnt[k] || 0));
  const bot = G.flip ? -1 : 1;
  [['#barBot', bot], ['#barTop', -bot]].forEach(([id, s]) => {
    const bar = $(id); $('.dotc', bar).className = 'dotc' + (s === 1 ? '' : ' b');
    $('.who', bar).innerHTML = G.opp === 'human' ? colName(s) : G.opp === 'demo' ? t('computer') + ' <small>· ' + lvLabel(s) + '</small>' : s === G.human ? t(G.shared ? 'player' : 'you') : t('computer') + ' <small>· ' + lvLabel(s) + '</small>';
    let h = '';
    for (const k of 'qrbnp') { const miss = Math.max(0, I[k] - (cnt[s === 1 ? k : k.toUpperCase()] || 0)); for (let i = 0; i < miss; i++) h += pieceHtml(-s * K[k]); }
    const d = mat * s; if (d > 0) h += '<b>+' + d + '</b>';
    $('.cap', bar).innerHTML = h;
  });
  drawClocks();
}
function renderMoves() {
  const el = $('#moves'); let h = '', no = +G.plies[0].fen.split(' ')[5] || 1;
  const blackFirst = sideAt(0) === -1;
  for (let i = 1; i <= last(); i++) {
    const white = sideAt(i - 1) === 1;
    if (white || i === 1) h += '<span class="n">' + no + '.</span>';
    if (i === 1 && blackFirst) h += '<span class="m">...</span>';
    h += '<span class="m' + (i === G.cur ? ' cur' : i > G.cur ? ' fut' : '') + '" data-i="' + i + '">' + sanLang(G.plies[i].san) + (G.an && G.an.loss[i] >= 200 ? '??' : G.an && G.an.loss[i] >= 90 ? '?' : '') + '</span>';
    if (!white) no++;
  }
  el.innerHTML = h;
  const c = $('.cur', el); if (c) el.scrollTop = Math.max(0, c.offsetTop - el.offsetTop - el.clientHeight / 2);
  const on = openingName(); $('#opening').innerHTML = on ? '<b>' + on + '</b>' : '&nbsp;';
  renderAnalysis();
}
function renderStats() {
  const st = S.stats[statKey()] || { w: 0, d: 0, l: 0 };
  $('#stat').innerHTML = '<div><b>' + st.w + '</b><span>' + t('won') + '</span></div><div><b>' + st.d + '</b><span>' + t('drawn') + '</span></div><div><b>' + st.l + '</b><span>' + t('lost') + '</span></div>';
  $('#statLv').textContent = useCustom(1) ? t('custom7') : t('level') + ' ' + lvFor(1) + ' · ' + t('lv')[lvFor(1)];
}
function render(anim) { renderBoard(anim); drawGone(); renderBars(); renderStatus(); renderMoves(); renderHint(); drawEval(); renderStats(); drawExplain(); }

/* ---------- Settings panel ---------- */
function renderSettings() {
  $$('#segOpp button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.opp));
  $$('#segColor button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.color));
  $('#lvWrap').hidden = S.opp === 'human'; $('#fldColor').hidden = S.opp !== 'cpu'; $('#fldLv2').hidden = S.opp !== 'demo';
  $('[data-step="lv2"] output').textContent = S.level2 + ' · ' + t('lv')[S.level2]; $('#oCoach').checked = S.coach; $('label[for="oCoach"]').textContent = t(isNerd() ? 'oCoachN' : 'oCoach'); $('#oArrow').checked = S.arrow;
  $('#selThink').innerHTML = [0, 1, 2, 3, 5, 10, 20, 30].map(v => '<option value="' + v + '"' + (v === S.think ? ' selected' : '') + '>' + (v ? v + ' s' : t('thinkAuto')) + '</option>').join(''); $('#fldThink').hidden = $('#thinkNote').hidden = S.opp === 'human';
  const lvs = maxLv() === 7 ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 6], curLv = Math.min(S.level, maxLv());
  $('#levels').style.gridTemplateColumns = 'repeat(' + lvs.length + ',1fr)';
  $('#levels').innerHTML = lvs.map(i => '<button type="button" class="lv" data-lv="' + i + '" aria-pressed="' + (i === curLv) + '" title="' + t('level') + ' ' + i + '">' + (i === 7 ? FOX : pieceHtml(i)) + '<span>' + t('lv')[i] + '</span></button>').join('');
  $('#oThreat').checked = S.threat; $('#kUse').checked = S.custom;
  $$('[data-k]').forEach(inp => { const k = inp.dataset.k; inp.value = S[k]; inp.nextElementSibling.textContent = k === 'ct' ? (S.ct / 10).toFixed(1) + ' s' : k === 'cr' ? S.cr + '%' : S[k]; });
  $('#lvDesc').textContent = t('lvd')[curLv]; $('#lvName').textContent = S.opp === 'cpu' ? t('level') + ' ' + S.level + '/6' : S.opp === 'demo' ? t('white') + ' ' + S.level + ' · ' + t('black') + ' ' + S.level2 : '';
  $('#selClock').innerHTML = CLOCKS.map(c => { const p = c.split('+'); return '<option value="' + c + '"' + (c === S.clk ? ' selected' : '') + '>' + (c === 'off' ? t('noClock') : c === 'custom' ? t('custom') : p[0] + ' ' + t('minShort') + (+p[1] ? ' + ' + p[1] + ' s' : '') + (c === '10+0' ? ' (' + t('std') + ')' : '')) + '</option>'; }).join('');
  $('#clockCustom').hidden = S.clk !== 'custom';
  $('[data-step="min"] output').textContent = S.min + ' ' + t('minShort'); $('[data-step="inc"] output').textContent = S.inc + ' s'; $('[data-step="hc"] output').textContent = S.hc;
  $('#rngHint').value = S.hd;
  $('#oSound').checked = S.sound; $('#oDots').checked = S.dots; $('#oEval').checked = S.evalbar; $('#oQueen').checked = S.queen; $('#oBlind').checked = S.blind; $('#oGone').checked = S.gone; $('#cli').placeholder = t('cliPh');
  $('#selSet').innerHTML = ['auto', 'classic', 'pixel', 'letters'].map(v => '<option value="' + v + '"' + (v === S.set ? ' selected' : '') + '>' + t('set' + v[0].toUpperCase() + v.slice(1)) + '</option>').join('');
}
function applyLang() {
  root.lang = S.lang; document.title = t('title');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-title]').forEach(e => { e.title = t(e.dataset.i18nTitle); });
  $('#cli').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const raw = e.target.value.trim(); e.target.value = ''; if (!raw) return;
  log('$ ' + raw);
  const a = raw.split(/\s+/), c = a[0].toLowerCase();
  if (c === 'help') log(t('cliHelp'));
  else if (c === 'sudo' && a[1] === 'unlock') { S.secret = true; save(); renderSettings(); log(t('cliUnlock')); }
  else if (c === 'sudo') log(t('cliSudo')); else if (c === 'xyzzy') log(t('cliXyzzy')); else if (c === 'whoami') log(t('cliWho')); else if (c === 'exit' || c === 'quit') log(t('cliExit'));
  else if (c === 'about') log(t('cliAbout')); else if (c === 'kaizen') log(t('cliKaizen')); else if (c === 'gemba') log(t('cliGemba')); else if (c === 'pdca') log(t('cliPdca')); else if (c === '5s') log(t('cli5s'));
  else if (c === 'undo') undo(); else if (c === 'redo') redo(); else if (c === 'flip') $('#bFlip').click(); else if (c === 'new') newGame(); else if (c === 'hint' || c === 'go') askHint();
  else if (c === 'fen') log(G.plies[G.cur].fen);
  else if (c === 'eval') log('static eval (side to move): ' + fmtScore(E.evaluate()));
  else if (c === 'moves') log(LM.map(m => sanLang(E.san(m))).join(' ') || '-');
  else if (c === 'level' && +a[1] >= 1 && +a[1] <= 6) { S.level = +a[1]; renderSettings(); renderBars(); renderStats(); save(); log('level ' + S.level + ' ' + t('lv')[S.level]); }
  else if (c === 'perft' && +a[1] >= 1 && +a[1] <= 5) { const X = SlyEngine(); X.setFen(G.plies[G.cur].fen); const t0 = performance.now(), n = X.perft(+a[1]); log('perft(' + a[1] + ') = ' + n + ' in ' + Math.round(performance.now() - t0) + ' ms'); }
  else if (c === 'board') { let o = ''; for (let r = 7; r >= 0; r--) { o += (r + 1) + ' '; for (let f = 0; f < 8; f++) o += ' ' + 'kqrbnp.PNBRQK'[E.at(r * 16 + f) + 6]; o += '\n'; } log(o + '   a b c d e f g h'); }
  else {
    const m = LM.find(x => E.uci(x) === c || E.san(x).replace(/[+#]/g, '') === raw.replace(/[+#]/g, '') || sanLang(E.san(x)).replace(/[+#]/g, '') === raw.replace(/[+#]/g, ''));
    if (m && canMove()) doMove(m, 'click'); else log(t('cliBad') + raw);
  }
});
$$('[data-lang-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langSet === S.lang));
  renderSettings(); if (ready) render(0);
}

/* ---------- Sharing: the whole game lives in the part of the link after #, which browsers never send to a server ---------- */
function shareUrl(res) {
  const p = new URLSearchParams(), n = res ? last() : G.cur;
  if (G.plies[0].fen !== START) p.set('f', G.plies[0].fen);
  p.set('m', G.plies.slice(1, n + 1).map(x => x.u.slice(0, 4) + x.u.slice(4).toUpperCase()).join(''));
  p.set('o', G.opp === 'cpu' ? 'c' + S.level + (G.human === 1 ? 'w' : 'b') : G.opp === 'demo' ? 'd' + S.level + S.level2 : 'h');
  if (G.clockOn) { p.set('t', G.min + '-' + G.inc); const c = n === last() ? clock.t : G.plies[n].t; p.set('k', Math.round(c[0] / 1000) + '-' + Math.round(c[1] / 1000)); }
  if (res && G.over) { p.set('r', G.over.why + '.' + (G.over.r === '1-0' ? 'w' : G.over.r === '0-1' ? 'b' : 'd')); p.set('h', G.hints); }
  return location.origin + location.pathname + '#' + p.toString();
}
function shareResult() {
  if (!G.over) return;
  const z = Math.ceil(last() / 2), h = G.hints ? t('shHints', { k: G.hints }) : t('shNoHint'), v = { n: S.level, l: t('lv')[S.level], z, h, r: G.over.r };
  const line = G.opp !== 'cpu' ? t('sh2p', v) : G.over.r === '1/2-1/2' ? t('shDraw', v) : (G.over.r === '1-0') === (G.human === 1) ? t('shWon', v) : t('shLost', v);
  const url = shareUrl(true), text = line + ' ' + t('shSee');
  if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({ title: 'SlyChess', text, url }).catch(() => {});
  else copy(text + ' ' + url + '\n' + t('shBy'), t('resCopied'));
}
function fromShare(hash) {
  const p = new URLSearchParams(String(hash).replace(/^#/, ''));
  if (!p.has('m') && !p.has('f')) return null;
  const us = (p.get('m') || '').match(/[a-h][1-8][a-h][1-8][QRBN]?/g) || [], o = p.get('o') || 'c3w', tt = (p.get('t') || '').split('-').map(Number), k = (p.get('k') || '').split('-').map(Number);
  const g = { f: p.get('f') || '', us, opp: o[0] === 'h' ? 'human' : o[0] === 'd' ? 'demo' : 'cpu', human: o[2] === 'b' ? -1 : 1, clockOn: tt.length === 2 && tt[0] > 0, min: Math.min(180, tt[0] || 10), inc: Math.min(60, tt[1] || 0) };
  if (o[0] !== 'h' && +o[1] >= 1 && +o[1] <= 6) S.level = +o[1];
  if (o[0] === 'd' && +o[2] >= 1 && +o[2] <= 6) S.level2 = +o[2];
  g.flip = g.opp === 'cpu' && g.human === -1;
  const rr = (p.get('r') || '').split('.');
  if (rr.length === 2 && ['mate', 'stale', 'fifty', 'rep', 'mat', 'time', 'resign', 'agree'].indexOf(rr[0]) >= 0 && 'wbd'.indexOf(rr[1]) >= 0) { g.over = { r: rr[1] === 'w' ? '1-0' : rr[1] === 'b' ? '0-1' : '1/2-1/2', why: rr[0] }; g.shared = true; g.counted = true; g.hints = Math.max(0, Math.min(999, parseInt(p.get('h'), 10) || 0)); }
  const built = buildGame(g); if (!built) return null;
  if (built.clockOn && k.length === 2 && k[0] >= 0 && k[1] >= 0) built.plies.forEach(x => { x.t = [k[0] * 1000, k[1] * 1000]; });
  S.opp = built.opp;
  return built;
}
function pgn() {
  const d = new Date(), names = s => G.opp === 'human' ? (s === 1 ? 'White' : 'Black') : G.opp === 'cpu' && s === G.human ? 'Player' : 'SlyChess level ' + lvFor(s) + ' (' + T.en.lv[lvFor(s)] + ')';
  const res = G.over && G.cur === last() ? G.over.r : '*';
  let h = '[Event "SlyChess"]\n[Site "slysolutions.nl/chess"]\n[Date "' + d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0') + '"]\n[White "' + names(1) + '"]\n[Black "' + names(-1) + '"]\n[Result "' + res + '"]\n';
  if (G.clockOn) h += '[TimeControl "' + G.min * 60 + (G.inc ? '+' + G.inc : '') + '"]\n';
  if (G.plies[0].fen !== START) h += '[SetUp "1"]\n[FEN "' + G.plies[0].fen + '"]\n';
  let no = +G.plies[0].fen.split(' ')[5] || 1, body = '';
  for (let i = 1; i <= last(); i++) { const w = sideAt(i - 1) === 1; if (w) body += no + '. '; else if (i === 1) body += no + '... '; body += G.plies[i].san + ' '; if (!w) no++; }
  return h + '\n' + body + res + '\n';
}
function copy(text, msg) {
  const done = () => toast(msg || t('copied'));
  const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb); else fb();
}
let toastT; function toast(msg) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2600); }

/* ---------- Controls ---------- */
function togglePause() {
  if (!(G.clockOn || G.opp === 'demo') || G.over) return; clock.paused = !clock.paused; clock.last = performance.now();
  if (G.opp === 'demo' && clock.paused) { turnSeq++; cancelJob(); thinking = false; }
  if (!clock.paused && G.opp === 'demo' && G.cur < last()) { gotoPly(last()); return; }
  renderStatus(); paintMarks(); drawClocks(); if (!clock.paused && !thinking && !job) next(); }
function twoStep(btn, key, sureKey, fn, need) {
  let armed = 0;
  btn.addEventListener('click', () => {
    const lab = btn.querySelector('i') || btn;
    if (need() && !armed) { armed = setTimeout(() => { armed = 0; lab.textContent = t(key); }, 3000); lab.textContent = t(sureKey); return; }
    clearTimeout(armed); armed = 0; lab.textContent = t(key); fn();
  });
}
$('#bUndo').onclick = undo; $('#bRedo').onclick = redo;
$('#bFirst').onclick = () => { let i = 0; while (i < last() && !humanTurn(i)) i++; gotoPly(i); };
$('#bLast').onclick = () => gotoPly(last());
$('#bFlip').onclick = () => { G.flip = !G.flip; render(0); save(); };
$('#bHint').onclick = $('#bHint2').onclick = askHint;
$('#bHintOff').onclick = () => { hint = null; renderHint(); };
$('#bPause').onclick = togglePause;
twoStep($('#bResign'), 'resign', 'sure', () => {
  if (G.over || G.cur !== last()) return;
  const loser = G.opp === 'cpu' ? G.human : E.side(); turnSeq++;
  G.over = { r: loser === 1 ? '0-1' : '1-0', why: 'resign' }; sfx('end'); finish();
}, () => true);
twoStep($('#bNew'), 'newGame', 'newSure', () => newGame(), () => G.plies.length > 2 && !G.over);
$('#bDraw').onclick = () => {
  if (G.over || G.cur !== last()) return;
  if (G.opp === 'cpu' && !(cpuScore != null && (cpuScore < -40 || (Math.abs(cpuScore) < 25 && G.plies.length > 60)))) { toast(t('drawNo')); return; }
  if (G.opp === 'cpu') toast(t('drawYes'));
  turnSeq++; G.over = { r: '1/2-1/2', why: 'agree' }; sfx('end'); finish();
};
$('#segOpp').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.opp = b.dataset.v; renderSettings(); save(); };
$('#segColor').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.color = b.dataset.v; renderSettings(); save(); };
$('#levels').onclick = e => { const b = e.target.closest('.lv'); if (!b) return; S.level = +b.dataset.lv; renderSettings(); renderBars(); renderStats(); save(); };
$('#selClock').onchange = e => { S.clk = e.target.value; renderSettings(); save(); };
$$('.step').forEach(st => st.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.d, k = st.dataset.step;
  if (k === 'min') S.min = Math.max(1, Math.min(180, S.min + d * (S.min >= 20 && !(S.min === 20 && d < 0) ? 5 : 1)));
  if (k === 'lv2') { S.level2 = Math.max(1, Math.min(6, S.level2 + d)); if (ready) renderBars(); }
  if (k === 'inc') S.inc = Math.max(0, Math.min(60, S.inc + d));
  if (k === 'hc') { S.hc = Math.max(1, Math.min(3, S.hc + d)); if (hint && (hint.busy || hint.lines.length < Math.min(S.hc, LM.length))) askHint(); else renderHint(); }
  renderSettings(); save();
}));
$('#rngHint').oninput = e => { S.hd = +e.target.value; renderHint(); save(); };
$('#oSound').onchange = e => { S.sound = e.target.checked; save(); if (S.sound) sfx('move'); };
$('#oDots').onchange = e => { S.dots = e.target.checked; paintMarks(); save(); };
$('#oEval').onchange = e => { S.evalbar = e.target.checked; drawEval(); save(); if (S.evalbar && !job && !thinking) bgEval(); };
$('#oQueen').onchange = e => { S.queen = e.target.checked; save(); };
$('#oGone').onchange = e => { S.gone = e.target.checked; drawGone(); save(); };
$('#oBlind').onchange = e => { S.blind = e.target.checked; renderStatus(); save(); };
$('#bShare').onclick = shareResult; $('#bWhy').onclick = toggleExplain;
$('#oCoach').onchange = e => { S.coach = e.target.checked; save(); if (S.coach && !job && !thinking && !coaching) bgEval(); };
$('#bAnalyse').onclick = analyse;
$('#oThreat').onchange = e => { S.threat = e.target.checked; paintMarks(); save(); };
$('#kUse').onchange = e => { S.custom = e.target.checked; renderBars(); renderStats(); save(); };
$$('[data-k]').forEach(inp => inp.addEventListener('input', () => { S[inp.dataset.k] = +inp.value; renderSettings(); save(); }));
$('#selThink').onchange = e => { S.think = +e.target.value; save(); };
$('#oArrow').onchange = e => { S.arrow = e.target.checked; renderHint(); save(); };
$('#anOut').onclick = e => { const a = e.target.closest('[data-i]'); if (!a) return; e.preventDefault(); gotoPly(+a.dataset.i); };
$('#selSet').onchange = e => { S.set = e.target.value; renderSettings(); render(0); save(); };
$('#moves').onclick = e => { const m = e.target.closest('[data-i]'); if (!m) return; const i = +m.dataset.i; gotoPly(humanTurn(i) || i === last() ? i : Math.min(i + 1, last())); };
$('#bLink').onclick = () => copy(shareUrl(), t('linkCopied'));
$('#bPgn').onclick = () => copy(pgn());
$('#bPgnDl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pgn()], { type: 'application/x-chess-pgn' })); a.download = 'slychess.pgn'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
$('#bFenCopy').onclick = () => copy(G.plies[G.cur].fen);
$('#bFenLoad').onclick = () => { const v = $('#inFen').value.trim(); if (!v || !newGame({ f: v })) { load(); toast(t('badFen')); next(); } else $('#inFen').value = ''; };
$('#bStatReset').onclick = () => { S.stats = {}; renderStats(); save(); };
$('#bPerft').onclick = () => { const X = SlyEngine(); X.setFen(START); const t0 = performance.now(), n = X.perft(4); log('perft(4) = ' + n + (n === 197281 ? ' ok' : ' MISMATCH, expected 197281') + ' in ' + Math.round(performance.now() - t0) + ' ms'); };
$$('[data-lang-set]').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.langSet; applyLang(); save(); }));
const themeBtns = $$('[data-theme-set]');
function setTheme(th, store) {
  if (th === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', th);
  themeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === th));
  if (store) try { localStorage.setItem('bb_theme', JSON.stringify(th)); } catch (e) {}
  if (ready) { renderSettings(); render(0); }
}
themeBtns.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet, true)));
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); undo(); } else if (e.key === 'ArrowRight') { e.preventDefault(); redo(); }
  else if (e.key === 'h' || e.key === 'H') askHint(); else if (e.key === 'f' || e.key === 'F') $('#bFlip').click();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && G) save(); });
window.addEventListener('pagehide', () => { if (G) save(); });
window.addEventListener('hashchange', () => { const g = fromShare(location.hash); if (!g) return; G = g; clearHash(); renderSettings(); startGame(); toast(t(g.shared ? 'loadedShared' : 'loaded')); });
function clearHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }

/* ---------- Start ---------- */
let saved = null;
try { saved = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
if (saved && saved.S) { for (const k in DEF) if (typeof saved.S[k] === typeof DEF[k]) S[k] = saved.S[k]; if (!(S.level >= 1 && S.level <= 7)) S.level = 3; if ([0, 1, 2, 3, 5, 10, 20, 30].indexOf(S.think) < 0) S.think = 0; if (!(S.level2 >= 1 && S.level2 <= 6)) S.level2 = 5; if (['cpu', 'human', 'demo'].indexOf(S.opp) < 0) S.opp = 'cpu'; if (CLOCKS.indexOf(S.clk) < 0) S.clk = '10+0'; }
setTheme(root.getAttribute('data-theme') || 'auto', false);
let msg = '';
const shared = fromShare(location.hash);
if (shared) { G = shared; clearHash(); msg = shared.shared ? 'loadedShared' : 'loaded'; }
else if (saved && saved.G) { try { G = buildGame(saved.G); if (G && G.plies.length > 1) msg = 'resumed'; } catch (e) { G = null; } }
applyLang();
log('SlyChess engine ready · own code, no libraries'); log('net: no requests to others · CSP default-src \'none\' · storage: localStorage only');
if (G) startGame(); else newGame();
if (msg) toast(t(msg));
/* The service worker (sw.js) says when a newer page has been stored: offer it, never reload by itself (a game may be on). */
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'updated' || $('#updbtn')) return;
  const b = document.createElement('button'); b.id = 'updbtn'; b.type = 'button'; b.className = 'btn primary upd'; b.dataset.i18n = 'updReady'; b.textContent = t('updReady');
  b.addEventListener('click', () => location.reload()); document.body.appendChild(b);
});
window.SlyChessDebug = { E, get G() { return G; }, get S() { return S; } };
})();
