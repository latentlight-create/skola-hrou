#!/bin/sh
# Builds zorka.html (artifact fragment) and index.html (standalone page for GitHub Pages) from src/.
cd "$(dirname "$0")" || exit 1
python3 - <<'PY'
src = open('src/app.html', encoding='utf-8').read()
sym = open('src/symbols.js', encoding='utf-8').read()
out = src.replace('//__SYMBOLS__', sym)
open('zorka.html', 'w', encoding='utf-8').write(out)
head = ('<!doctype html><html lang="cs"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta name="apple-mobile-web-app-capable" content="yes">'
        '<meta name="mobile-web-app-capable" content="yes">'
        '<meta name="apple-mobile-web-app-status-bar-style" content="default">'
        '<meta name="apple-mobile-web-app-title" content="Zorčina škola">'
        '<meta name="theme-color" content="#dff0ff">'
        '<link rel="apple-touch-icon" href="icon.png">'
        '<link rel="icon" href="icon.png">'
        '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
        'body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style>'
        '</head><body>\n')
open('index.html', 'w', encoding='utf-8').write(head + out + '\n</body></html>')
print('built zorka.html (%d bytes) and index.html' % len(out))
PY
