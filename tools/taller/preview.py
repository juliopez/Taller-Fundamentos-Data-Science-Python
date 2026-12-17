"""Crea una vista previa autónoma en HTML, con las presentaciones incluidas."""
from pathlib import Path
import argparse
import base64
import json
import re

from sync_pdfs import DOCS as docs, entries

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument('destination', type=Path)
cli.add_argument('--ref', default='main', help='Referencia GitHub para enlaces a notebooks y otros archivos')
args = cli.parse_args()
html = (docs / 'index.html').read_text(encoding='utf-8')
html = re.sub(r'<link rel="icon"[^>]+>', '', html)
html = html.replace('<link rel="stylesheet" href="taller/portal.css">', '<style>' + (docs / 'taller/portal.css').read_text() + '</style>')
pdfs = []
for ident, original in entries():
    pdf = docs / 'taller' / 'presentaciones' / (ident + '.pdf')
    data = pdf.read_bytes()
    if data != original.read_bytes():
        raise SystemExit(f'Actualiza la copia local de {original.name} con sync_pdfs.py.')
    pdfs.append(f'<script id="pdf-data-{ident}" type="application/octet-stream">{base64.b64encode(data).decode("ascii")}</script>')
runtime = '<script>window.TALLER_PREVIEW_REF=' + json.dumps(args.ref).replace('<','\\u003c') + ';</script>'
html = html.replace('<script src="taller/datos.js" defer></script>', '\n'.join(pdfs) + '\n' + runtime + '\n<script src="taller/datos.js" defer></script>')
for name in ['datos.js', 'portal.js']:
    content = (docs / 'taller' / name).read_text(encoding='utf-8')
    if name == 'datos.js':
        content += '\n' + '\n'.join(p.read_text() for p in sorted((docs / 'taller' / 'pdf').glob('*.js')))
    content = re.sub(r'</script', r'<\\/script', content, flags=re.I)
    html = html.replace(f'<script src="taller/{name}" defer></script>', '<script>' + content + '</script>')
html += '\n<!-- PDF.js 4.10.38 (Apache-2.0)\n' + (docs / 'taller' / 'pdf' / 'LICENSE').read_text().replace('--', '—') + '\n-->\n'
args.destination.write_text(html, encoding='utf-8')
