# Portal del Taller

GitHub Pages sigue sirviendo la carpeta `docs/`. `index.html` y `taller/` componen el sitio; las demás entradas HTML de navegación son redirecciones relativas para marcadores previos. No ejecutar un cambio de configuración de Pages.

La lista de recursos resuelve únicamente caminos del Taller. `datos.js` contiene metadatos de presentación; no cambia ningún original. PDF.js se incluye localmente, bajo licencia Apache-2.0 en `docs/taller/pdf/LICENSE`, y no se carga hasta que se abre un PDF. Leer PDF y descargar documentos requiere acceso a los archivos públicos de GitHub. La vista previa no inicia servicios: ejecuta `python3 tools/taller/preview.py Vista-previa-Taller.html` y abre el archivo en un navegador.

Pruebas: servir `docs/` con `python3 -m http.server 8906 -d docs` y ejecutar `node tools/taller/test.cjs` con Playwright y Chromium. Variables opcionales: TALLER_URL, TALLER_CHROME, TALLER_CAPTURAS.
