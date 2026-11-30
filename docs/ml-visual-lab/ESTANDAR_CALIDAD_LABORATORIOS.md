# Estándar de calidad de laboratorios — v2.0

Aprobado el 29 de noviembre de 2026. Referencia: laboratorio de regresión lineal. Alcance: los 21 laboratorios, incluida la referencia.

## Rúbrica
| Criterio | Máximo | Evidencia exigida |
|---|---:|---|
| Fidelidad matemática y algorítmica | 20 | Ecuaciones y resultados contrastados con casos de prueba; supuestos explícitos |
| Visualización del mecanismo interno | 20 | Estados, operaciones y resultados vinculados gráficamente |
| Interactividad significativa | 15 | Controles que modifican variables relevantes y respuesta coherente |
| Evolución del proceso | 10 | Pasos reproducibles, avance y reinicio; secuencia de cálculo si no hay entrenamiento iterativo |
| Indicadores cuantitativos reales | 10 | Métricas calculadas a partir del estado mostrado |
| Integración matemática y gráfica | 10 | Fórmulas KaTeX y correspondencia con variables visuales |
| Calidad visual y legibilidad | 5 | Ejes, unidades, leyenda, contraste, responsive |
| Interpretación pedagógica | 5 | Objetivo, instrucciones, interpretación y límites |
| Reproducibilidad | 5 | Datos, parámetros iniciales y semillas documentados |

Escala por criterio: 0/25/50/75/100% del máximo, según evidencia ausente/parcial básica/parcial sustancial/casi completa/completa. Sin evidencia no se acredita cumplimiento. Pendiente de prueba no equivale a defecto confirmado. Aceptación individual >=90/100 y sin errores críticos de matemática, algoritmo o funcionamiento. No compensar laboratorios deficientes con el promedio. No inventar entrenamiento iterativo en KNN o PCA. Distinguir entrenamiento de validación y esquemas de resultados calculados. Contenido autónomo, sin referencias narrativas al video. Mantener trazabilidad en documentación.

## Plan de homologación
1. Auditar los 21 laboratorios y establecer línea base verificable.
2. Corregir brechas por laboratorio, preservando teoría y versiones.
3. Probar casos numéricos, interacción, reinicio, fórmulas y regresiones.
4. Verificar navegador, responsive, accesibilidad y despliegue.
5. Liberar v2.0 solo tras satisfacer todos los criterios.

## Inventario y brechas preliminares (no calificaciones)
| Laboratorio | Foco de revisión |
|---|---|
| Regresión lineal | Referencia; verificar convergencia, métricas y controles |
| Regresión logística | Entrenamiento de coeficientes y pérdida |
| KNN | Consulta, distancias, votación y validación de K |
| Árboles | Cortes candidatos, Gini y ruta de decisión |
| SVM | Optimización del margen y soporte |
| Naive Bayes | Probabilidades por clase y normalización |
| Redes neuronales | Propagación y actualización de parámetros |
| Random Forest | Diversidad, árboles y agregación |
| Boosting | Modelos débiles, residuos y pérdida |
| K-Means | Asignación, actualización y convergencia |
| PCA | Covarianza, componentes y varianza |
| Semisupervisado | Confianza y reentrenamiento |
| Refuerzo | Política, recompensas y valores Q |
| Regresión múltiple | Ajuste de coeficientes y residuos |
| Función de costo | Predicciones y pérdida vinculadas |
| Descenso de gradiente | Gradiente, tasa y trayectoria |
| Kernel Trick | Espacios y separabilidad |
| Sobreajuste | Entrenamiento y validación calculados |
| Red multicapa | Activaciones y retropropagación |
| Funciones de activación | Efecto en neurona y derivadas |
| Hiperparámetros | Rendimiento y generalización |

Estado inicial: 0/21 certificados bajo este estándar. La referencia no queda exenta. Las brechas son hipótesis de revisión derivadas del código, no resultados de auditoría visual.

## Ampliación aprobada 30 noviembre
Caso realista breve con datos identificados como sintéticos, pregunta y respuesta verificable, definición narrativa, conceptos coherentes con el caso, parámetros e hiperparámetros diferenciados, limitaciones y diagnóstico. Vincular teoría con laboratorio y explicar dimensionalidad. En 3D exigir aprendizaje efectivo cuando corresponda, residuos, métricas, cámara y alternativa accesible.

## Presentación matemática — 30 noviembre
Las ecuaciones centrales se presentan en bloques independientes KaTeX, con explicación previa, definición de símbolos e índices, límites explícitos de sumatorias e interpretación posterior. Evitar concentrar varias ecuaciones centrales en un párrafo. Distinguir función de pérdida y objetivo de optimización.

## Criterio editorial de títulos
Los encabezados de las fichas deben identificar el contenido disciplinar dirigido al estudiante, sin referencias al proceso de elaboración, ampliación o revisión pedagógica del material. Aplicación inicial: regresión lineal y múltiple; extensión a otras fichas previa autorización.
