#!/usr/bin/env python3
"""Monta index.html (ficheiro único) a partir de index.src.html:
/*__FONTES__*/ -> Anybody + Onest em base64 (_fontes/fontes.css). Fotos e vídeos ficam em media/."""
import os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open('index.src.html', encoding='utf-8').read()
out = src.replace('/*__FONTES__*/', open('_fontes/fontes.css', encoding='utf-8').read())
assert '/*__FONTES__*/' not in out
open('index.html', 'w', encoding='utf-8').write(out)
print('index.html %.0f KB' % (len(out.encode()) / 1024))
