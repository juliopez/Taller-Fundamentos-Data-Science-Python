# 📘 Dataset: datos_taller_integrador_STEM.csv
**Autor:** Dr. Julio López Nunez (Curso Fundamentos de Data Science con Python, UDLA)
**Descripción:**  
Este dataset ficticio contiene información académica, demográfica y conductual de 450 estudiantes inscritos en cursos STEM (matemáticas, física y estadística).  
Su finalidad es servir como base para el **Taller Integrador de la Sesión 6**, donde los participantes aplicarán técnicas de preprocesamiento, EDA, visualización y modelado predictivo con MLP.

---

## Objetivos del Dataset
- Permitir el desarrollo de un flujo completo de análisis de datos.
- Incluir ejemplos simulados de datos sucios para practicar la limpieza.
- Practicar la clasificación binaria de la aprobación con una MLP.
- Integrar reflexión ética y análisis de sesgos.

---

## Estructura General del Dataset

- **Registros:** 450 estudiantes  
- **Columnas:** 17 variables  
- **Tipo de datos:** mixtos (numéricos, categóricos, ordinales)
- **Incluye outliers, valores inconsistentes y nulos** para promover un análisis realista.

---

## Diccionario de Datos

| Variable | Tipo | Descripción |
|---------|------|-------------|
| `id_estudiante` | Entero | Identificador único del estudiante. |
| `sexo` | Categórica | Sexo: M, F, *No responde*, X. |
| `edad` | Entero | Edad del estudiante (incluye outliers). |
| `dependencia_colegio` | Categórica | Tipo de colegio: municipal, subvencionado, pagado. Contiene variaciones de formato y nulos. |
| `nota_diagnostico_matematica` | Float | Nota diagnóstica (1.0–7.0) con outliers y nulos. |
| `nivel_algebra` | Entero | Nivel 1–4. Contiene valores inválidos (0, 5). |
| `promedio_lab_fisica` | Float | Nota promedio de laboratorio (nulos incluidos). |
| `quizzes_estadistica` | Float | Resultados en quizzes de estadística (nulos incluidos). |
| `horas_estudio_semanal` | Entero | Horas semanales, incluye valores extremos (40, 50, -2). |
| `asistencia_porcentaje` | Entero | Porcentaje de asistencia, incluye valores fuera del 0–100. |
| `participacion_clases` | Mixto | Escala 1–5, con valores ruidosos (“NA”, 0). |
| `entregas_atrasadas` | Entero | Actividades entregadas tarde (incluye outliers 15 y 20). |
| `uso_plataforma_aprendizaje` | Entero | 0=no, 1=sí. Contiene valores inválidos (2). |
| `asiste_tutorias` | Entero | 0=no, 1=sí. |
| `nota_final` | Float | Nota final del curso (1.0–7.0). |
| `aprueba` | Entero | 1=aprueba, 0=reprueba (según nota_final). |
| `riesgo_desercion` | Entero | 0–1, con ruido introducido para análisis ético. |

---

## Particularidades del Dataset (para limpieza)

Este dataset incluye deliberadamente:

- **Valores faltantes** (en diagnóstico, laboratorio, asistencia, etc.).  
- **Outliers** (horas de estudio, asistencia, edad).  
- **Datos inconsistentes** (“NA”, valores fuera de rango, errores de tipeo).  
- **Variables categóricas con ruido** (municipal/MUNICIPAL).  
- **Relaciones no lineales** para justificar el uso de MLP.  

Los participantes deberán detectar, justificar y corregir estas anomalías.

---

## Ruta principal: predecir la aprobación

La variable objetivo es `aprueba` (1 = aprueba, 0 = reprueba). Usa la [plantilla en Colab](https://colab.research.google.com/github/juliopez/Taller-Fundamentos-Data-Science-Python/blob/main/06_Actividad_Final/Taller_Integrador_STEM_PLANTILLA.ipynb) como punto de partida. Debes completar tu propio análisis y entrenar una **MLP de clasificación binaria**.

1. Revisa el diccionario, explora y documenta los problemas de calidad de los datos. Presenta al menos tres visualizaciones relevantes.
2. Define qué información estaría disponible al momento de predecir. No uses `id_estudiante`, `nota_final` ni `riesgo_desercion` como entradas. La nota final determina la aprobación y usarla daría al modelo parte de la respuesta.
3. Separa entrenamiento, validación y prueba. Ajusta imputación, escalado y codificación solo con entrenamiento. Usa validación para decisiones de modelado y reserva la prueba para la evaluación final.
4. Entrena la MLP con salida sigmoide y pérdida `binary_crossentropy`. Presenta las curvas de entrenamiento y validación, matriz de confusión, métricas por clase y una comparación con un referente sencillo.
5. Explica los errores, limitaciones y posibles efectos injustos. Usa la [rúbrica](RUBRICA.md) para revisar tu trabajo.

### Extensiones opcionales, sin plantilla propia

Después de completar la ruta principal, puedes explorar la regresión de `nota_final` o la clasificación de la etiqueta simulada `riesgo_desercion`. Son extensiones, no sustituyen la entrega principal ni agregan puntaje. Requieren redefinir entradas, salida y métricas. Si predices la nota final, no uses `aprueba` como entrada. La etiqueta de riesgo no representa deserción observada y no permite validar decisiones sobre estudiantes reales.

---

## Consideraciones Éticas
Este dataset es ficticio y no representa información real de estudiantes.  
Fue creado como ejemplo didáctico para promover el análisis crítico y ético; no permite validar decisiones sobre estudiantes reales.

---

## Archivo
- **Nombre:** `datos_taller_integrador_STEM.csv`  
- **Formato:** CSV con codificación UTF-8  
- **Filas:** 450  
- **Columnas:** 17  

---

## 📝 Licencia
El dataset ficticio original se distribuye bajo [Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](../LICENSE). Atribuye a Julio López Núñez al reutilizarlo.
