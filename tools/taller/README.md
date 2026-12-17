# Portal del Taller

GitHub Pages sirve la carpeta `docs/`. `index.html` y `taller/` componen el sitio; las demás entradas HTML de navegación son redirecciones relativas para marcadores previos. No se requiere cambiar la configuración de Pages.

Los PDFs se leen y se descargan desde el mismo sitio. Las copias de `docs/taller/presentaciones/` son idénticas a sus archivos del catálogo. Al actualizar una presentación, conserva su nombre y ejecuta `python3 tools/taller/sync_pdfs.py`; comprueba la sincronización con el mismo comando seguido de `--check`. PDF.js se incluye localmente con su licencia Apache-2.0 en `docs/taller/pdf/LICENSE`, y no se carga hasta que se abre un PDF.

Para una vista previa autónoma, ejecuta `python3 tools/taller/preview.py Vista-previa-Taller.html` y abre el archivo en un navegador. El HTML incluye los siete PDFs; verlos, paginarlos y descargarlos no necesita internet. La opción `--ref` permite indicar la referencia GitHub de los notebooks en esa vista previa. Colab, los enlaces de referencia y los demás archivos externos siguen necesitando conexión.

Pruebas: servir `docs/` con `python3 -m http.server 8906 -d docs` y ejecutar `node tools/taller/test.cjs` con Playwright y Chromium. Variables opcionales: `TALLER_URL`, `TALLER_CHROME`, `TALLER_CAPTURAS` y `TALLER_HTML` (activa la prueba sin red).
