#!/usr/bin/env python3
"""SlyChess build: a Sly Solutions project (https://slysolutions.nl)

Assembles ../site/chess/index.html from app_template.html, engine.js and app.js. Fonts and the logo are
inlined so the page is one self-contained file. The Content-Security-Policy meta tag gets a sha256 hash per
inline script and allows no connections at all (no connect-src), so the browser enforces "nothing leaves this page".
The extra permissions: worker-src blob: for the engine, which runs in a Worker built from the page's own code, and
'self' for the files next to index.html that make the app installable and usable offline (manifest.webmanifest, its
icons and sw.js; those are written by hand or by make_icon.py, not by this script).

The icon (icon-tab.png for the browser tab, icon-touch.png for a shortcut on a phone, both made by make_icon.py) is
inlined as a data URL too: no icon file on the server and no request for one."""
import base64, hashlib, os, re
H = os.path.dirname(os.path.abspath(__file__))
S = lambda p: open(os.path.join(H, p), encoding='utf-8').read()
B = lambda p: base64.b64encode(open(os.path.join(H, p), 'rb').read()).decode()
ASSETS = {
    '{{FONT_MANROPE}}': B('fonts/manrope.woff2'), '{{FONT_MONO400}}': B('fonts/spacemono400.woff2'), '{{FONT_MONO700}}': B('fonts/spacemono700.woff2'),
    '{{ICON_TAB}}': B('icon-tab.png'), '{{ICON_TOUCH}}': B('icon-touch.png'),
    '{{BRAND_SVG_SMALL}}': S('brand.svg').replace('class="icon o"', ''),
    '{{ENGINE_JS}}': S('engine.js'), '{{APP_JS}}': S('app.js'),
}
t = S('app_template.html')
for k, v in ASSETS.items():
    t = t.replace(k, v)
scripts = re.findall(r'<script\b[^>]*>(.*?)</script>', t, flags=re.S)
assert len(scripts) == 3, f'{len(scripts)} inline scripts, expected 3'   # early theme script, engine + app, service worker registration
hashes = ' '.join("'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in scripts)
csp = '; '.join(["default-src 'none'", 'script-src ' + hashes, "style-src 'unsafe-inline'", "img-src 'self' data:", 'font-src data:', "worker-src 'self' blob:", "manifest-src 'self'", "base-uri 'none'", "form-action 'none'"])
t = t.replace('{{CSP}}', csp)
assert not re.search(r'\{\{[A-Z_0-9]+\}\}', t), 'placeholder not replaced'
assert chr(0x2014) not in t, 'em dash in output'
out = os.path.join(H, '..', 'site', 'chess', 'index.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(t)
print('written', os.path.relpath(out, os.path.join(H, '..')), round(len(t.encode()) / 1024), 'KB')
