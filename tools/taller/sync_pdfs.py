"""Copia los PDFs del catálogo al origen de GitHub Pages o verifica la copia."""
from pathlib import Path
import argparse
import json

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / 'docs'
CATALOG = DOCS / 'taller' / 'datos.js'
OUTPUT = DOCS / 'taller' / 'presentaciones'

def entries():
    text = CATALOG.read_text(encoding='utf-8')
    parsed = json.loads(text[text.index('{'):text.rindex('}')+1])
    for item in parsed['resources']:
        if item['path'].endswith('.pdf'):
            yield item['id'], ROOT / item['path']

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    if not args.check:
        OUTPUT.mkdir(parents=True, exist_ok=True)
    expected = set()
    for ident, original in entries():
        filename = ident + '.pdf'
        expected.add(filename)
        dest = OUTPUT / filename
        data = original.read_bytes()
        if args.check:
            if not dest.is_file() or dest.read_bytes() != data:
                raise SystemExit(f'PDF desincronizado: {dest}')
        else:
            dest.write_bytes(data)
    if set(p.name for p in OUTPUT.glob('*.pdf')) != expected:
        raise SystemExit('Hay PDFs sin entrada en el catálogo.')

if __name__ == '__main__':
    main()
