# Plan de homologación v2.0
Fecha: 29 de noviembre de 2026. Inicio previsto: lunes 30 de noviembre de 2026.

Referencia normativa: [ESTANDAR_CALIDAD_LABORATORIOS.md](ESTANDAR_CALIDAD_LABORATORIOS.md). Umbral individual 90/100, sin defectos críticos. Regresión lineal como referencia; 0/21 certificados al cierre de esta jornada.

| Bloque | Laboratorios y representación prevista |
|---|---|
| 1. Modelos básicos | Regresión lineal (2D), regresión múltiple (3D), logística (2D), KNN (2D/3D), árboles (2D y jerarquía) |
| 2. Clasificación avanzada | SVM (2D/3D), Naive Bayes (2D), redes neuronales (2D/3D) |
| 3. Ensambles | Random Forest (2D y jerarquías), Boosting (2D) |
| 4. Otros paradigmas | K-Means (2D/3D), PCA (2D/3D), semisupervisado (2D), refuerzo (2D) |
| 5. Fundamentos matemáticos | Costo (2D/3D), gradiente (2D/3D), Kernel Trick (2D→3D) |
| 6. Fundamentos avanzados | Sobreajuste, red multicapa, activaciones e hiperparámetros (2D) |

Total: 21 laboratorios, 9 candidatos a componente 3D y 12 a 2D/diagramas. La dimensionalidad es una decisión pedagógica, no un requisito decorativo.

## Arquitectura propuesta
Conservar SVG para 2D y evaluar Plotly.js para 3D científico en GitHub Pages. Carga diferida, versión fijada, rotación, zoom, ejes y unidades, cámara restablecible, sincronización de parámetros y métricas, alternativa 2D/textual ante falta de WebGL. No se ha integrado ni probado Plotly todavía. Superficies neuronales simplificadas deben identificarse como tales.

## Procedimiento
Auditoría inicial, diagnóstico, rediseño, pruebas numéricas y funcionales, evaluación con rúbrica, homologación, documentación y publicación. Preservar teoría, autonomía editorial, KaTeX, historial de versiones y trazabilidad. Verificar navegador, responsive, accesibilidad y despliegue antes de v2.0.

## Punto de reanudación
Bloque 1: auditar regresión lineal como referencia; después logística, KNN y árboles. Árboles ya dispone de CART recursivo con datos específicos y pruebas aisladas de profundidad 0–3 (ver DISENO_LAB_ARBOLES.md), pendiente validación visual. No se certifica ningún laboratorio sin evidencia. No modificar configuración GitHub Pages (main/docs). URL pública: https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/ml-visual-lab/.

Pendientes transversales: verificar KaTeX y regresiones de JavaScript en navegador real, comprobar despliegue, revisar autonomía editorial. v2.0 permanece NO-GO hasta cierre de auditoría.

## Actualización 30 noviembre
Regresión múltiple adelantada al bloque 1 (5 laboratorios; bloque 5 queda con 3). Implementación inicial SVG con rotación, 36 jornadas sintéticas, descenso de gradiente y consulta. Plotly, zoom, extensión a más predictores y verificación navegador pendientes. Total 21 sin cambios.

## Prioridad vigente — 30 noviembre
Por decisión del responsable, completar primero las fichas teóricas conforme a [ESTANDAR_FICHAS_TEORICAS.md](ESTANDAR_FICHAS_TEORICAS.md). Diferir revisión de visualizaciones, animaciones y laboratorios. No avanzar de ficha sin autorización expresa. Esta prioridad prevalece sobre el orden experimental anterior; no cambia el inventario ni los criterios de certificación.
