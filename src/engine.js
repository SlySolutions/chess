/* SlyChess engine: own code, no third-party library. 0x88 board, alpha-beta with quiescence,
   transposition table, null move, late move reductions. Runs in the page and (same source) in a Worker. */
function SlyEngine() {
'use strict';
const KN = [33, 31, 18, 14, -33, -31, -18, -14], KG = [1, -1, 16, -16, 17, 15, -17, -15], BD = [17, 15, -17, -15], RD = [1, -1, 16, -16];
const VAL = [0, 100, 320, 330, 500, 900, 0];
const MATE = 30000, INF = 32000, MAXPLY = 64, STK = 4096;
const board = new Int8Array(128);
let side = 1, castle = 0, ep = -1, half = 0, full = 1, wk = 4, bk = 116, hLo = 0, hHi = 0, sp = 0;

/* ---- Zobrist keys (fixed seed) ---- */
let seed = 0x2F6E2B1;
function rnd() { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; }
const zLo = new Int32Array(13 * 128), zHi = new Int32Array(13 * 128);
for (let i = 0; i < 13 * 128; i++) { zLo[i] = rnd(); zHi[i] = rnd(); }
const zcLo = new Int32Array(16), zcHi = new Int32Array(16), zeLo = new Int32Array(8), zeHi = new Int32Array(8);
for (let i = 0; i < 16; i++) { zcLo[i] = rnd(); zcHi[i] = rnd(); }
for (let i = 0; i < 8; i++) { zeLo[i] = rnd(); zeHi[i] = rnd(); }
const zsLo = rnd(), zsHi = rnd();
const CM = new Int8Array(128).fill(15);
CM[0] = 13; CM[4] = 12; CM[7] = 14; CM[112] = 7; CM[116] = 3; CM[119] = 11;

const uMove = new Int32Array(STK), uCap = new Int8Array(STK), uCastle = new Int8Array(STK), uEp = new Int16Array(STK), uHalf = new Int16Array(STK), uLo = new Int32Array(STK), uHi = new Int32Array(STK);

function X(p, s) { const i = (p + 6) * 128 + s; hLo ^= zLo[i]; hHi ^= zHi[i]; }
function rehash() {
  hLo = 0; hHi = 0;
  for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } if (board[s]) X(board[s], s); }
  hLo ^= zcLo[castle]; hHi ^= zcHi[castle];
  if (ep >= 0) { hLo ^= zeLo[ep & 7]; hHi ^= zeHi[ep & 7]; }
  if (side === -1) { hLo ^= zsLo; hHi ^= zsHi; }
}

/* ---- FEN ---- */
const PCH = 'kqrbnp.PNBRQK';
function setFen(fen) {
  const f = String(fen).trim().split(/\s+/);
  if (f.length < 2) return false;
  const rows = f[0].split('/');
  if (rows.length !== 8) return false;
  const b = new Int8Array(128); let nwk = 0, nbk = 0, w = -1, k = -1;
  for (let r = 0; r < 8; r++) {
    let file = 0;
    for (const ch of rows[7 - r]) {
      if (ch >= '1' && ch <= '8') { file += +ch; continue; }
      const i = PCH.indexOf(ch); if (i < 0 || ch === '.' || file > 7) return false;
      const p = i - 6, s = r * 16 + file;
      if ((p === 1 || p === -1) && (r === 0 || r === 7)) return false;
      if (p === 6) { nwk++; w = s; } if (p === -6) { nbk++; k = s; }
      b[s] = p; file++;
    }
    if (file !== 8) return false;
  }
  if (nwk !== 1 || nbk !== 1) return false;
  if (f[1] !== 'w' && f[1] !== 'b') return false;
  board.set(b); wk = w; bk = k; side = f[1] === 'w' ? 1 : -1;
  castle = 0; const c = f[2] || '-';
  if (c.includes('K') && board[4] === 6 && board[7] === 4) castle |= 1;
  if (c.includes('Q') && board[4] === 6 && board[0] === 4) castle |= 2;
  if (c.includes('k') && board[116] === -6 && board[119] === -4) castle |= 4;
  if (c.includes('q') && board[116] === -6 && board[112] === -4) castle |= 8;
  ep = -1;
  if (f[3] && /^[a-h][36]$/.test(f[3])) {
    const e = (f[3].charCodeAt(1) - 49) * 16 + (f[3].charCodeAt(0) - 97), pw = e - side * 16;
    if (board[pw] === -side && !board[e] && ((!((pw + 1) & 0x88) && board[pw + 1] === side) || (!((pw - 1) & 0x88) && board[pw - 1] === side))) ep = e;
  }
  half = Math.max(0, Math.min(150, parseInt(f[4], 10) || 0)); full = Math.max(1, parseInt(f[5], 10) || 1);
  sp = 0; rehash();
  if (attacked(side === 1 ? bk : wk, side)) return false;   // side that just moved may not be in check
  return true;
}
function sqName(s) { return 'abcdefgh'[s & 7] + ((s >> 4) + 1); }
function fen() {
  let o = '';
  for (let r = 7; r >= 0; r--) {
    let e = 0;
    for (let f = 0; f < 8; f++) { const p = board[r * 16 + f]; if (!p) { e++; continue; } if (e) { o += e; e = 0; } o += PCH[p + 6]; }
    if (e) o += e; if (r) o += '/';
  }
  const c = (castle & 1 ? 'K' : '') + (castle & 2 ? 'Q' : '') + (castle & 4 ? 'k' : '') + (castle & 8 ? 'q' : '');
  return o + ' ' + (side === 1 ? 'w' : 'b') + ' ' + (c || '-') + ' ' + (ep >= 0 ? sqName(ep) : '-') + ' ' + half + ' ' + full;
}

/* ---- Attacks ---- */
function attacked(sq, by) {
  let t;
  if (by === 1) { t = sq - 15; if (!(t & 0x88) && board[t] === 1) return true; t = sq - 17; if (!(t & 0x88) && board[t] === 1) return true; }
  else { t = sq + 15; if (!(t & 0x88) && board[t] === -1) return true; t = sq + 17; if (!(t & 0x88) && board[t] === -1) return true; }
  const n = 2 * by, k = 6 * by, b = 3 * by, r = 4 * by, q = 5 * by;
  for (let i = 0; i < 8; i++) {
    t = sq + KN[i]; if (!(t & 0x88) && board[t] === n) return true;
    t = sq + KG[i]; if (!(t & 0x88) && board[t] === k) return true;
  }
  for (let i = 0; i < 4; i++) {
    let d = BD[i]; t = sq + d;
    while (!(t & 0x88)) { const p = board[t]; if (p) { if (p === b || p === q) return true; break; } t += d; }
    d = RD[i]; t = sq + d;
    while (!(t & 0x88)) { const p = board[t]; if (p) { if (p === r || p === q) return true; break; } t += d; }
  }
  return false;
}
function inCheck() { return attacked(side === 1 ? wk : bk, -side); }

/* ---- Move generation (pseudo-legal). Move = from | to<<7 | promo<<14 | flag<<17 | captured<<20; flag 1 ep, 2 castle, 4 double push ---- */
function gen(L, caps) {
  let n = 0; const s = side;
  for (let sq = 0; sq < 120; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = board[sq]; if (p * s <= 0) continue;
    const t = p * s;
    if (t === 1) {
      const f = sq + 16 * s, rk = sq >> 4, pr = s === 1 ? rk === 6 : rk === 1;
      if (!board[f]) {
        if (pr) { L[n++] = sq | f << 7 | 5 << 14; if (!caps) { L[n++] = sq | f << 7 | 2 << 14; L[n++] = sq | f << 7 | 4 << 14; L[n++] = sq | f << 7 | 3 << 14; } }
        else if (!caps) { L[n++] = sq | f << 7; if ((s === 1 ? rk === 1 : rk === 6) && !board[f + 16 * s]) L[n++] = sq | (f + 16 * s) << 7 | 4 << 17; }
      }
      for (let dx = -1; dx <= 1; dx += 2) {
        const c = f + dx; if (c & 0x88) continue;
        const v = board[c];
        if (v * s < 0) {
          const cb = (-v * s) << 20;
          if (pr) { L[n++] = sq | c << 7 | 5 << 14 | cb; if (!caps) { L[n++] = sq | c << 7 | 2 << 14 | cb; L[n++] = sq | c << 7 | 4 << 14 | cb; L[n++] = sq | c << 7 | 3 << 14 | cb; } }
          else L[n++] = sq | c << 7 | cb;
        } else if (c === ep) L[n++] = sq | c << 7 | 1 << 17 | 1 << 20;
      }
    } else if (t === 2 || t === 6) {
      const O = t === 2 ? KN : KG;
      for (let i = 0; i < 8; i++) {
        const to = sq + O[i]; if (to & 0x88) continue;
        const v = board[to];
        if (v * s > 0) continue;
        if (v) L[n++] = sq | to << 7 | (-v * s) << 20; else if (!caps) L[n++] = sq | to << 7;
      }
      if (t === 6 && !caps) {
        const b0 = s === 1 ? 0 : 112, kb = s === 1 ? 1 : 4, qb = s === 1 ? 2 : 8;
        if (sq === b0 + 4) {
          if ((castle & kb) && !board[b0 + 5] && !board[b0 + 6] && !attacked(b0 + 4, -s) && !attacked(b0 + 5, -s) && !attacked(b0 + 6, -s)) L[n++] = sq | (b0 + 6) << 7 | 2 << 17;
          if ((castle & qb) && !board[b0 + 3] && !board[b0 + 2] && !board[b0 + 1] && !attacked(b0 + 4, -s) && !attacked(b0 + 3, -s) && !attacked(b0 + 2, -s)) L[n++] = sq | (b0 + 2) << 7 | 2 << 17;
        }
      }
    } else {
      for (let k = 0; k < 2; k++) {
        if ((k === 0 && t === 4) || (k === 1 && t === 3)) continue;
        const D = k === 0 ? BD : RD;
        for (let i = 0; i < 4; i++) {
          const d = D[i]; let to = sq + d;
          while (!(to & 0x88)) {
            const v = board[to];
            if (v) { if (v * s < 0) L[n++] = sq | to << 7 | (-v * s) << 20; break; }
            if (!caps) L[n++] = sq | to << 7;
            to += d;
          }
        }
      }
    }
  }
  return n;
}

function make(m) {
  const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, flag = (m >> 17) & 7;
  const p = board[from]; let cap = board[to];
  uMove[sp] = m; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uLo[sp] = hLo; uHi[sp] = hHi;
  if (ep >= 0) { hLo ^= zeLo[ep & 7]; hHi ^= zeHi[ep & 7]; }
  hLo ^= zcLo[castle]; hHi ^= zcHi[castle];
  half++;
  if (flag === 1) { const c = to - side * 16; cap = board[c]; board[c] = 0; X(cap, c); }
  else if (cap) X(cap, to);
  uCap[sp] = cap; sp++;
  if (cap || p === side) half = 0;
  board[from] = 0; X(p, from);
  const np = promo ? promo * side : p;
  board[to] = np; X(np, to);
  if (flag === 2) {
    const rf = to > from ? to + 1 : to - 2, rt = to > from ? to - 1 : to + 1, r = board[rf];
    board[rf] = 0; X(r, rf); board[rt] = r; X(r, rt);
  }
  if (p === 6) wk = to; else if (p === -6) bk = to;
  castle &= CM[from] & CM[to];
  ep = -1;
  if (flag === 4) { const e = -p; if ((!((to + 1) & 0x88) && board[to + 1] === e) || (!((to - 1) & 0x88) && board[to - 1] === e)) ep = to - side * 16; }
  if (ep >= 0) { hLo ^= zeLo[ep & 7]; hHi ^= zeHi[ep & 7]; }
  hLo ^= zcLo[castle] ^ zsLo; hHi ^= zcHi[castle] ^ zsHi;
  if (side === -1) full++;
  side = -side;
}
function unmake() {
  sp--; const m = uMove[sp]; side = -side; if (side === -1) full--;
  const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, flag = (m >> 17) & 7;
  let p = board[to]; if (promo) p = side;
  board[from] = p; board[to] = 0;
  const cap = uCap[sp];
  if (flag === 1) board[to - side * 16] = cap; else board[to] = cap;
  if (flag === 2) { if (to > from) { board[to + 1] = board[to - 1]; board[to - 1] = 0; } else { board[to - 2] = board[to + 1]; board[to + 1] = 0; } }
  if (p === 6) wk = from; else if (p === -6) bk = from;
  castle = uCastle[sp]; ep = uEp[sp]; half = uHalf[sp]; hLo = uLo[sp]; hHi = uHi[sp];
}
function makeNull() {
  uMove[sp] = 0; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uLo[sp] = hLo; uHi[sp] = hHi; sp++;
  if (ep >= 0) { hLo ^= zeLo[ep & 7]; hHi ^= zeHi[ep & 7]; }
  ep = -1; half = 0; hLo ^= zsLo; hHi ^= zsHi; side = -side;
}
function unmakeNull() { sp--; side = -side; ep = uEp[sp]; half = uHalf[sp]; hLo = uLo[sp]; hHi = uHi[sp]; }

const tmp = new Int32Array(256);
function legal() {
  const n = gen(tmp, false), out = [];
  for (let i = 0; i < n; i++) { const m = tmp[i]; make(m); if (!attacked(side === 1 ? bk : wk, side)) out.push(m); unmake(); }
  return out;
}
function perft(d) {
  if (d === 0) return 1;
  const L = new Int32Array(256), n = gen(L, false); let c = 0;
  for (let i = 0; i < n; i++) { make(L[i]); if (!attacked(side === 1 ? bk : wk, side)) c += perft(d - 1); unmake(); }
  return c;
}

/* ---- SAN (English letters) ---- */
function san(m) {
  const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, flag = (m >> 17) & 7, cap = m >>> 20;
  const t = Math.abs(board[from]); let s;
  if (flag === 2) s = to > from ? 'O-O' : 'O-O-O';
  else if (t === 1) s = (cap ? 'abcdefgh'[from & 7] + 'x' : '') + sqName(to) + (promo ? '=' + ' PNBRQ'[promo] : '');
  else {
    let dis = '', same = false, sf = false, sr = false;
    for (const o of legal()) {
      const of = o & 127;
      if (of !== from && ((o >> 7) & 127) === to && board[of] === board[from]) { same = true; if ((of & 7) === (from & 7)) sf = true; if ((of >> 4) === (from >> 4)) sr = true; }
    }
    if (same) dis = !sf ? 'abcdefgh'[from & 7] : !sr ? String((from >> 4) + 1) : sqName(from);
    s = ' PNBRQK'[t] + dis + (cap ? 'x' : '') + sqName(to);
  }
  make(m); if (inCheck()) s += legal().length ? '+' : '#'; unmake();
  return s;
}
function uci(m) { return sqName(m & 127) + sqName((m >> 7) & 127) + (((m >> 14) & 7) ? ' pnbrq'[(m >> 14) & 7] : ''); }
function fromUci(u) { u = String(u).toLowerCase(); for (const m of legal()) if (uci(m) === u) return m; return 0; }

/* ---- Evaluation ---- */
const PST = [null,
 [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
 [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
 [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
 [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
 [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
 [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
 [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50]];
const PASS = [0, 5, 10, 20, 40, 70, 110, 0], PH = [0, 0, 1, 1, 2, 4, 0];
const wpMin = new Int8Array(10), wpMax = new Int8Array(10), bpMin = new Int8Array(10), bpMax = new Int8Array(10), wpN = new Int8Array(10), bpN = new Int8Array(10);
function evaluate() {
  let sc = 0, phase = 0, wB = 0, bB = 0, wMat = 0, bMat = 0, wProx = 0, bProx = 0;
  for (let f = 0; f < 10; f++) { wpMin[f] = 9; wpMax[f] = -1; bpMin[f] = 9; bpMax[f] = -1; wpN[f] = 0; bpN[f] = 0; }
  for (let sq = 0; sq < 120; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    const p = board[sq]; if (!p) continue;
    const r = sq >> 4, f = sq & 7;
    if (p > 0) {
      if (p === 6) continue;
      sc += VAL[p] + PST[p][(7 - r) * 8 + f]; phase += PH[p];
      if (p === 1) { if (r < wpMin[f + 1]) wpMin[f + 1] = r; if (r > wpMax[f + 1]) wpMax[f + 1] = r; wpN[f + 1]++; } else { wMat += VAL[p]; if (p === 3) wB++; if (boldK) wProx += 14 - Math.abs(r - (bk >> 4)) - Math.abs(f - (bk & 7)); }
    } else {
      if (p === -6) continue;
      const t = -p;
      sc -= VAL[t] + PST[t][r * 8 + f]; phase += PH[t];
      if (t === 1) { if (r < bpMin[f + 1]) bpMin[f + 1] = r; if (r > bpMax[f + 1]) bpMax[f + 1] = r; bpN[f + 1]++; } else { bMat += VAL[t]; if (t === 3) bB++; if (boldK) bProx += 14 - Math.abs(r - (wk >> 4)) - Math.abs(f - (wk & 7)); }
    }
  }
  if (phase > 24) phase = 24;
  const eg = 24 - phase;
  if (wB >= 2) sc += 30; if (bB >= 2) sc -= 30;
  let wP = 0, bP = 0;
  for (let f = 1; f <= 8; f++) {
    if (wpN[f]) {
      wP += wpN[f]; if (wpN[f] > 1) sc -= 12 * (wpN[f] - 1);
      if (!wpN[f - 1] && !wpN[f + 1]) sc -= 10;
      const r = wpMax[f];
      if (bpMax[f] <= r && bpMax[f - 1] <= r && bpMax[f + 1] <= r) sc += (PASS[r] * (24 + eg)) / 24 | 0;
    }
    if (bpN[f]) {
      bP += bpN[f]; if (bpN[f] > 1) sc += 12 * (bpN[f] - 1);
      if (!bpN[f - 1] && !bpN[f + 1]) sc += 10;
      const r = bpMin[f];
      if (wpMin[f] >= r && wpMin[f - 1] >= r && wpMin[f + 1] >= r) sc -= (PASS[7 - r] * (24 + eg)) / 24 | 0;
    }
  }
  /* Boldness: the engine's own pieces are worth more close to the enemy king */
  if (boldK) sc += (boldSide === 1 ? wProx : -bProx) * boldK / 40 | 0;
  const wi = (7 - (wk >> 4)) * 8 + (wk & 7), bi = (bk >> 4) * 8 + (bk & 7);
  sc += ((PST[6][wi] - PST[6][bi]) * phase + (PST[7][wi] - PST[7][bi]) * eg) / 24 | 0;
  /* Mop-up: with a clear lead and little material left, drive the bare king to the edge and bring the own king near */
  if (eg >= 12) {
    const lead = wMat + wP * 100 - bMat - bP * 100;
    if (lead > 300 || lead < -300) {
      const lk = lead > 0 ? bk : wk, kd = Math.abs((wk >> 4) - (bk >> 4)) + Math.abs((wk & 7) - (bk & 7));
      const cd = Math.max(3 - (lk >> 4), (lk >> 4) - 4) + Math.max(3 - (lk & 7), (lk & 7) - 4);
      const mop = 12 * cd + 5 * (14 - kd);
      sc += lead > 0 ? mop : -mop;
    }
  }
  return (side === 1 ? sc : -sc) + 10;
}
function bigPieces(s) { for (let sq = 0; sq < 120; sq++) { if (sq & 0x88) { sq += 7; continue; } const t = board[sq] * s; if (t > 1 && t < 6) return true; } return false; }

/* ---- Search ---- */
const TTB = 18, TTM = (1 << TTB) - 1;
const ttLo = new Int32Array(1 << TTB), ttHi = new Int32Array(1 << TTB), ttMv = new Int32Array(1 << TTB), ttS = new Int16Array(1 << TTB), ttD = new Int8Array(1 << TTB), ttF = new Int8Array(1 << TTB);
const mv = [], ms = [], pvT = [], pvLen = new Int32Array(MAXPLY + 2), k1 = new Int32Array(MAXPLY + 2), k2 = new Int32Array(MAXPLY + 2);
for (let i = 0; i < MAXPLY + 2; i++) { mv.push(new Int32Array(256)); ms.push(new Int32Array(256)); pvT.push(new Int32Array(MAXPLY + 2)); }
const hist = new Int32Array(2 * 128 * 128);
let nodes = 0, stopAt = Infinity, aborted = false, boldK = 0, boldSide = 1, lastBold = 0;

function isRep() {
  let i = sp - 2; const lim = sp - half;
  while (i >= lim && i >= 0) { if (uLo[i] === hLo && uHi[i] === hHi) return true; i -= 2; }
  return false;
}
function pick(L, S, i, n) {
  let b = i, bs = S[i];
  for (let j = i + 1; j < n; j++) if (S[j] > bs) { bs = S[j]; b = j; }
  if (b !== i) { const m = L[i]; L[i] = L[b]; L[b] = m; S[b] = S[i]; S[i] = bs; }
  return L[i];
}
function quiesce(a, b, ply) {
  if ((++nodes & 4095) === 0 && Date.now() > stopAt) aborted = true;
  if (aborted) return 0;
  const stand = evaluate();
  if (ply >= MAXPLY) return stand;
  if (stand >= b) return stand;
  if (stand > a) a = stand;
  const L = mv[ply], S = ms[ply], n = gen(L, true);
  for (let i = 0; i < n; i++) { const m = L[i]; S[i] = (m >>> 20) * 16 - Math.abs(board[m & 127]) + ((m >> 14) & 7) * 8; }
  let best = stand;
  for (let i = 0; i < n; i++) {
    const m = pick(L, S, i, n);
    if (stand + VAL[m >>> 20] + 200 + (((m >> 14) & 7) ? 800 : 0) < a) continue;
    make(m);
    if (attacked(side === 1 ? bk : wk, side)) { unmake(); continue; }
    const s = -quiesce(-b, -a, ply + 1);
    unmake();
    if (aborted) return 0;
    if (s > best) { best = s; if (s > a) { a = s; if (s >= b) break; } }
  }
  return best;
}
function search(d, a, b, ply, nullOk) {
  if ((++nodes & 4095) === 0 && Date.now() > stopAt) aborted = true;
  if (aborted) return 0;
  pvLen[ply] = 0;
  if (half >= 100 || isRep()) return boldK ? (side === boldSide ? -(boldK >> 1) : boldK >> 1) : 0;   // a bold engine dislikes draws
  if (ply >= MAXPLY - 1) return evaluate();
  const chk = inCheck(); if (chk) d++;
  if (d <= 0) return quiesce(a, b, ply);
  const pvNode = b - a > 1, idx = hLo & TTM; let ttMove = 0;
  if (ttLo[idx] === hLo && ttHi[idx] === hHi) {
    ttMove = ttMv[idx];
    if (!pvNode && ttD[idx] >= d) {
      let s = ttS[idx]; if (s > MATE - 200) s -= ply; else if (s < -MATE + 200) s += ply;
      const f = ttF[idx];
      if (f === 0 || (f === 1 && s >= b) || (f === 2 && s <= a)) return s;
    }
  }
  if (nullOk && !pvNode && !chk && d >= 3 && bigPieces(side) && evaluate() >= b) {
    makeNull(); const s = -search(d - 3, -b, -b + 1, ply + 1, false); unmakeNull();
    if (aborted) return 0;
    if (s >= b && s < MATE - 200) return b;
  }
  const L = mv[ply], S = ms[ply], n = gen(L, false), hs = side === 1 ? 0 : 16384;
  for (let i = 0; i < n; i++) {
    const m = L[i], cap = m >>> 20, pr = (m >> 14) & 7;
    S[i] = m === ttMove ? 1e7 : cap ? 1e6 + cap * 16 - Math.abs(board[m & 127]) + pr * 8 : pr ? 9e5 + pr : m === k1[ply] ? 8e5 : m === k2[ply] ? 7e5 : hist[hs + (m & 16383)];
  }
  let best = -INF, bestM = 0, lg = 0; const a0 = a;
  for (let i = 0; i < n; i++) {
    const m = pick(L, S, i, n);
    make(m);
    if (attacked(side === 1 ? bk : wk, side)) { unmake(); continue; }
    lg++;
    let s;
    if (lg === 1) s = -search(d - 1, -b, -a, ply + 1, true);
    else {
      let r = 0;
      if (d >= 3 && lg > 4 && !chk && !(m >>> 20) && !((m >> 14) & 7)) r = lg > 12 ? 2 : 1;
      s = -search(d - 1 - r, -a - 1, -a, ply + 1, true);
      if (s > a && r) s = -search(d - 1, -a - 1, -a, ply + 1, true);
      if (s > a && s < b) s = -search(d - 1, -b, -a, ply + 1, true);
    }
    unmake();
    if (aborted) return 0;
    if (s > best) {
      best = s; bestM = m;
      if (s > a) {
        a = s;
        const P = pvT[ply], C = pvT[ply + 1], cl = pvLen[ply + 1];
        P[0] = m; for (let j = 0; j < cl; j++) P[j + 1] = C[j]; pvLen[ply] = cl + 1;
        if (s >= b) {
          if (!(m >>> 20) && !((m >> 14) & 7)) {
            if (k1[ply] !== m) { k2[ply] = k1[ply]; k1[ply] = m; }
            const h = hs + (m & 16383); hist[h] += d * d; if (hist[h] > 600000) for (let j = 0; j < hist.length; j++) hist[j] >>= 1;
          }
          break;
        }
      }
    }
  }
  if (!lg) return chk ? -MATE + ply : 0;
  let st = best; if (st > MATE - 200) st += ply; else if (st < -MATE + 200) st -= ply;
  ttLo[idx] = hLo; ttHi[idx] = hHi; ttMv[idx] = bestM; ttS[idx] = st; ttD[idx] = d > 127 ? 127 : d; ttF[idx] = best <= a0 ? 2 : best >= b ? 1 : 0;
  return best;
}

/* o: {depth, time (ms), noise (centipawns), rand (0..1), exclude: [moves], onInfo(fn)} -> {move, score, pv, depth, nodes, ms} or null */
function think(o) {
  const t0 = Date.now(); nodes = 0; aborted = false; stopAt = Infinity;
  boldK = Math.max(0, Math.min(100, o.bold | 0)); boldSide = side;
  if (boldK !== lastBold) { ttLo.fill(0); ttHi.fill(0); lastBold = boldK; }
  const ex = o.exclude || [], root = legal().filter(m => ex.indexOf(m) < 0);
  if (!root.length) return null;
  k1.fill(0); k2.fill(0);
  if (o.rand && Math.random() < o.rand) { const m = root[Math.random() * root.length | 0]; return { move: m, score: 0, pv: [m], depth: 0, nodes: 0, ms: 0, random: true }; }
  if (o.noise) {
    let best = null, bs = -Infinity, real = 0;
    for (const m of root) {
      make(m); const s = -search(Math.min(o.depth || 1, 4) - 1, -INF, INF, 1, true); unmake();
      if (o.onRoot) o.onRoot(Math.min(o.depth || 1, 4), m, s, false);
      const v = s + (Math.random() * 2 - 1) * o.noise;
      if (v > bs) { bs = v; best = m; real = s; }
    }
    return { move: best, score: real, pv: [best], depth: o.depth || 1, nodes, ms: Date.now() - t0 };
  }
  let res = { move: root[0], score: 0, pv: [root[0]], depth: 0, nodes: 0, ms: 0 };
  const maxD = Math.min(o.depth || MAXPLY - 4, MAXPLY - 4);
  for (let d = 1; d <= maxD; d++) {
    if (d > 1 && o.time) stopAt = t0 + o.time;
    let a = -INF, bm = 0, bpv = null;
    for (let i = 0; i < root.length; i++) {
      const m = root[i]; make(m);
      let s;
      if (i === 0) s = -search(d - 1, -INF, -a, 1, true);
      else { s = -search(d - 1, -a - 1, -a, 1, true); if (s > a && !aborted) s = -search(d - 1, -INF, -a, 1, true); }
      unmake();
      if (aborted) break;
      if (o.onRoot) o.onRoot(d, m, s, s > a);
      if (s > a) { a = s; bm = m; bpv = [m]; for (let j = 0; j < pvLen[1]; j++) bpv.push(pvT[1][j]); }
    }
    if (aborted) { if (bm) res = { move: bm, score: a, pv: bpv, depth: d, nodes, ms: Date.now() - t0 }; break; }   // best of the moves finished at this depth
    res = { move: bm, score: a, pv: bpv, depth: d, nodes, ms: Date.now() - t0 };
    const k = root.indexOf(bm); root.splice(k, 1); root.unshift(bm);
    if (o.onInfo) o.onInfo(res);
    if (a > MATE - 200 || a < -MATE + 200) break;
    if (root.length === 1 && d >= 2) break;
    if (o.time && Date.now() - t0 > o.time * 0.55) break;
  }
  res.nodes = nodes; res.ms = Date.now() - t0;
  return res;
}

return {
  setFen, fen, legal, make, unmake, inCheck, san, uci, fromUci, think, perft, evaluate, sqName,
  at: s => board[s], attacked, side: () => side, half: () => half, full: () => full, ply: () => sp, MATE,
};
}
