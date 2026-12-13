#!/usr/bin/env python3
"""SlyChess share image (1200x630) for link previews: writes ../site/chess/og-image.png.
Drawn with the site's own fonts and the pixel pieces from app.js, so it needs no other assets."""
import os, re
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
rows = re.findall(r"'([.#]{12})'", open(os.path.join(H, 'app.js'), encoding='utf-8').read())[:72]
BITS = {k: rows[i * 12:(i + 1) * 12] for i, k in enumerate('PNBRQK')}
def font(name, size, weight=None):
    f = ImageFont.truetype(os.path.join(H, 'fonts', name), size)
    if weight: f.set_variation_by_axes([weight])
    return f
BG, INK, MUTED, ORANGE, LIGHT, DARK = '#14171B', '#E7E9EC', '#A6AEB8', '#F68712', '#8C97A4', '#4B5562'
S = 2                                    # supersample for smooth text and edges
im = Image.new('RGB', (1200 * S, 630 * S), BG); d = ImageDraw.Draw(im)
# board: Italian Game after 3. Bc4
FEN = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R'
bx, by, sq = 652 * S, 71 * S, 61 * S
PIECES = []
for r, row in enumerate(FEN.split('/')):
    f = 0
    for ch in row:
        if ch.isdigit(): f += int(ch); continue
        PIECES.append((f, r, ch)); f += 1
for r in range(8):
    for f in range(8):
        col = LIGHT if (r + f) % 2 == 0 else DARK
        if (f, r) in ((5, 7), (2, 4)): col = '#C98A4B' if (r + f) % 2 == 0 else '#A8672A'      # last move f1 to c4
        d.rectangle([bx + f * sq, by + r * sq, bx + (f + 1) * sq - 1, by + (r + 1) * sq - 1], fill=col)
d.rectangle([bx - 3 * S, by - 3 * S, bx + 8 * sq + 3 * S - 1, by + 8 * sq + 3 * S - 1], outline=INK, width=3 * S)
u = sq / 15.0
for f, r, ch in PIECES:
    bits = BITS[ch.upper()]; fill = '#FAFAFA' if ch.isupper() else ORANGE
    ox, oy = bx + f * sq + 1.5 * u, by + r * sq + 1.5 * u
    for pad, colr in ((u * 0.45, BG), (0, fill)):
        for y, line in enumerate(bits):
            for x, c in enumerate(line):
                if c == '#': d.rectangle([ox + x * u - pad, oy + y * u - pad, ox + (x + 1) * u + pad, oy + (y + 1) * u + pad], fill=colr)
# text
x0 = 72 * S
mono = font('spacemono700.woff2', 21 * S)
tx = x0
for ch in 'CHESS · PRIVATE · IN YOUR BROWSER':
    d.text((tx, 150 * S), ch, font=mono, fill=MUTED); tx += d.textlength(ch, font=mono) + 3 * S
big = font('manrope.woff2', 118 * S, 800)
d.text((x0 - 4 * S, 180 * S), 'Sly', font=big, fill=ORANGE)
d.text((x0 - 4 * S + d.textlength('Sly', font=big), 180 * S), 'Chess', font=big, fill=INK)
d.text((x0, 342 * S), 'Play chess against the computer', font=font('manrope.woff2', 34 * S, 700), fill=INK)
small = font('manrope.woff2', 27 * S, 500)
d.text((x0, 400 * S), 'No account · no cookies', font=small, fill=MUTED)
d.text((x0, 438 * S), 'Nothing leaves your browser', font=small, fill=MUTED)
url = 'slysolutions.nl/chess'; um = font('spacemono700.woff2', 24 * S)
d.text((x0, 520 * S), url, font=um, fill=INK)
d.rectangle([x0, 556 * S, x0 + d.textlength(url, font=um), 559 * S], fill=ORANGE)
out = os.path.join(H, '..', 'site', 'chess', 'og-image.png')
im.resize((1200, 630), Image.LANCZOS).quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out, optimize=True)
print('written', os.path.relpath(out, os.path.join(H, '..')), round(os.path.getsize(out) / 1024), 'KB')
