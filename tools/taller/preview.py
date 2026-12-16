"""Crea una vista previa autónoma en HTML a partir del portal estático."""
from pathlib import Path
import re,sys
docs=Path(__file__).resolve().parents[2]/'docs'
html=(docs/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link rel="icon"[^>]+>','',html)
html=html.replace('<link rel="stylesheet" href="taller/portal.css">','<style>'+(docs/'taller/portal.css').read_text()+'</style>')
for name in ['datos.js','portal.js']:
    content=(docs/'taller'/name).read_text(encoding='utf-8')
    if name=='datos.js':
        content+='\n'+'\n'.join(p.read_text() for p in sorted((docs/'taller/pdf').glob('*.js')))
    content=re.sub(r'</script',r'<\\/script',content,flags=re.I)
    html=html.replace(f'<script src="taller/{name}" defer></script>','<script>'+content+'</script>')
html+='\n<!-- PDF.js 4.10.38 (Apache-2.0)\n'+(docs/'taller/pdf/LICENSE').read_text().replace('--','—')+'\n-->\n'
Path(sys.argv[1]).write_text(html,encoding='utf-8')
