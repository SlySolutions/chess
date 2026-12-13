#!/usr/bin/env python3
"""SlyChess icon: writes icon-touch.png (180x180, full square) and icon-tab.png (64x64, rounded, transparent corners)
next to this script. build.py inlines both in the page as data URLs, so they travel along when the page is saved and
opened locally. Also writes icon-192.png, icon-512.png and icon-maskable-512.png to ../site/chess/: the icons that
manifest.webmanifest names for the installed app.

The drawing: the knight of the pixel piece set (the same 12 x 12 grid as BITS in app.js), orange on the dark site
colour, standing on an amber base. Every cell of the grid is a whole number of pixels (4 in the tab icon, 10 in the
touch icon), so the knight stays sharp, and at 16 pixels in a browser tab one cell is exactly one pixel."""
import os, re
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__))
BG, ORANGE, AMBER = '#14171B', '#F68712', '#FFB066'
S = 8                                    # supersample for the round corners of the tab icon

src = open(os.path.join(H, 'app.js'), encoding='utf-8').read()
rows = re.findall(r"'([.#]{12})'", src[src.index('const BITS'):src.index('const PIX')])
KNIGHT = rows[12:24]                     # BITS holds pawn, knight, bishop, rook, queen, king
assert len(KNIGHT) == 12, 'knight not found in app.js'

def draw(size, rounded, cell):
    """One icon of size x size pixels. rounded: dark tile with round corners on a transparent ground (browser tab);
    otherwise a full dark square (phones cut their own shape out of it, so the drawing stays further from the edge)."""
    if rounded:
        big = Image.new('RGBA', (size * S, size * S), (0, 0, 0, 0))
        ImageDraw.Draw(big).rounded_rectangle([0, 0, size * S - 1, size * S - 1], radius=size * S * 0.22, fill=BG)
        im = big.resize((size, size), Image.LANCZOS)
    else:
        im = Image.new('RGBA', (size, size), BG)
    d = ImageDraw.Draw(im)
    o = (size - 12 * cell) // 2
    for y, row in enumerate(KNIGHT):
        for x, ch in enumerate(row):
            if ch == '#':
                d.rectangle([o + x * cell, o + y * cell, o + (x + 1) * cell - 1, o + (y + 1) * cell - 1],
                            fill=AMBER if y >= 10 else ORANGE)
    return im

SITE = os.path.join(H, '..', 'site', 'chess')
# In src/, inlined by build.py: the icon for a phone shortcut and for the browser tab.
# In site/chess/, named by manifest.webmanifest: the icons of the installed app. In the maskable one the phone cuts
# its own shape (often a circle) out of the square, so the knight stays within the middle 80 percent.
for folder, name, size, rounded, cell in ((H, 'icon-touch.png', 180, False, 10), (H, 'icon-tab.png', 64, True, 4),
                                          (SITE, 'icon-192.png', 192, False, 11), (SITE, 'icon-512.png', 512, False, 30),
                                          (SITE, 'icon-maskable-512.png', 512, False, 26)):
    im = draw(size, rounded, cell)
    if not rounded:
        im = im.convert('RGB')
    out = os.path.join(folder, name)
    im.save(out, optimize=True)
    print('written', name, os.path.getsize(out), 'bytes')
