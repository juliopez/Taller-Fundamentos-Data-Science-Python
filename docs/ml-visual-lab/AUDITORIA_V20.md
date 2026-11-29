# Auditoría previa a v2.0

Estado: NO-GO para liberación definitiva. Versión pública sigue v1.9.

## Evidencia
- 14 fichas y 14 paneles matemáticos; 21 guías, 21 actividades, 13 enfoques comparables, 8 vistas; ruta y grupos cubren 21 índices únicos.
- Sintaxis JavaScript válida; sin IDs duplicados ni referencias literales a IDs ausentes.
- 21 motores ejecutados con DOM simulado y parámetros variados; sin excepciones ni NaN/Infinity en SVG final comprobado. No equivale a prueba de navegador.
- Correcciones: atributos role duplicados, enlace de salto sin conflicto hash, nombres accesibles de sliders, regiones logísticas/KNN/árbol y notas interpretativas básicas.

## Bloqueantes
- Acceso HTTP desde entorno de pruebas falló. Falta verificar despliegue, ejecución Chromium, 21 actividades, persistencia, navegación, 320–1920 px, KaTeX, contraste, lector de pantalla, Lighthouse y pruebas de usuario. Falta cotejo exhaustivo de cada segmento narrativo y ecuación, e interpretación cuantitativa completa. No se declara WCAG AA ni cobertura exhaustiva auditada.
