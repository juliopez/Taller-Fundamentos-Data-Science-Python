# Taller Fundamentos de Data Science con Python

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18705759.svg)](https://doi.org/10.5281/zenodo.18705759)
[![Licencia del Taller: CC BY 4.0](https://img.shields.io/badge/licencia-CC--BY%204.0-lightgrey)](LICENSE)

**[Abrir el portal del Taller](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/)** · Recorre los módulos, consulta los PDF y abre los cuadernos en Colab.

## Cómo citar este material

Si utilizas este material en investigación, docencia o desarrollo académico, por favor cita:

López-Núñez, J. *Taller Fundamentos de Data Science con Python*. Zenodo. Consulta el registro DOI para obtener la cita oficial.
https://doi.org/10.5281/zenodo.18705759

## Licencia y recursos de terceros

Los materiales originales del Taller (documentos, presentaciones, cuadernos, código propio y datos ficticios propios) se distribuyen bajo [Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Consulta el [aviso de licencia](LICENSE) y la sección de citación para atribuir el material a Julio López Núñez.

Los componentes, imágenes, marcas y demás recursos de terceros no quedan cubiertos por la licencia del Taller. Conserva sus créditos y consulta sus condiciones de reutilización. La presencia de un recurso en el repositorio no implica que su licencia se haya verificado.

[![Licencia de PDF.js: Apache 2.0](https://img.shields.io/badge/PDF.js-Apache%202.0-blue)](docs/taller/pdf/LICENSE) El visor PDF.js conserva su [licencia Apache 2.0](docs/taller/pdf/LICENSE).

Repositorio oficial del taller **“Fundamentos de Data Science con Python”**, orientado a académicas/os y profesionales que desean incorporar herramientas de análisis de datos y modelos de IA en su práctica educativa.

Open Educational Resource (OER) for Data Science and Artificial Intelligence education.

Este repositorio contiene:

- Presentaciones en formato **PDF**.  
- **Notebooks** de Google Colab / Jupyter (`.ipynb`).  
- Conjuntos de datos de ejemplo (`.csv`).  
- Actividades prácticas y material integrador.

---

## 🎥 Lista de reproducción (YouTube)

Las clases grabadas del taller se encuentran disponibles en la siguiente lista de reproducción:

👉 [Ver Lista de Reproducción](https://www.youtube.com/playlist?list=PLrc3rKEj3Qc8MUhUOp6fYlg-f3W3lHX5z)

Se recomienda seguir el orden de las sesiones y trabajar en paralelo con los notebooks disponibles en este repositorio.

---

## Objetivos del taller

Al finalizar el taller, las y los participantes serán capaces de:

1. Comprender los conceptos básicos de **Ciencia de Datos** y su aplicación en contextos educativos.
2. Manipular y explorar datos utilizando **Python**, `pandas` y librerías asociadas.
3. Implementar modelos básicos de **Machine Learning** (regresión y clasificación).
4. Entender la lógica de las **redes neuronales MLP** y entrenar un modelo simple.
5. Comprender las **redes neuronales convolucionales (CNN)** y distinguir la inferencia con MobileNetV2 de la adaptación de una red preentrenada.
6. Analizar críticamente los riesgos, sesgos e implicancias éticas del uso de IA en educación.
7. Desarrollar un **mini–proyecto integrador** de Ciencia de Datos aplicado a un problema real o educativo.

---

## Perfil de participantes

- Docentes de educación superior, docentes escolares, profesionales o asistentes académicos.
- Interés en análisis de datos, evaluación, investigación educativa o innovación docente.
- No se requiere experiencia previa en programación avanzada, pero sí disposición a trabajar con ejemplos prácticos en Python.

---
## Ruta de aprendizaje

| Módulo | Tema | Qué vas a hacer |
|---|---|---|
| 1 | [Python y tablas](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/1) | Carga archivos y trabaja con tablas en pandas. |
| 2 | [Explorar y limpiar datos](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/2) | Detecta faltantes, duplicados y valores fuera de rango. Comprueba qué quedó pendiente tras la limpieza. |
| 3 | [Primeros modelos](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/3) | Entrena y evalúa modelos de regresión y clasificación sin mezclar entrenamiento y prueba. |
| 4 | [Redes neuronales](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/4) | Entrena una red multicapa y aprende a interpretar sus curvas. |
| 5 | [Visión por computador y ética](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/5) | Clasifica imágenes con MobileNetV2 y analiza sus errores. CNN con MNIST es una extensión opcional. |
| 6 | [Proyecto integrador](https://juliopez.github.io/Taller-Fundamentos-Data-Science-Python/#modulo/6) | Predice la aprobación con una MLP sobre datos STEM ficticios. Nota final y riesgo simulado de deserción quedan como extensiones opcionales. |

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| [`00_Documentacion/`](00_Documentacion/) | Descriptor del Taller. |
| [`01_Presentaciones/`](01_Presentaciones/) | Presentaciones en PDF. |
| [`02_Datasets/`](02_Datasets/) | Archivos CSV de práctica. |
| [`03_Notebooks/`](03_Notebooks/) | Cuadernos de las primeras cinco sesiones. |
| [`04_Ejercicios_Practicos/`](04_Ejercicios_Practicos/) | Guías y cuadernos complementarios. |
| [`05_Imagenes/`](05_Imagenes/) | Muestras para la práctica de visión por computador. |
| [`06_Actividad_Final/`](06_Actividad_Final/) | Guía, plantilla y rúbrica del proyecto integrador. |
| [`docs/`](docs/) | Archivos del portal público. |

## Cómo usar este repositorio

### 1. Clonar o descargar el repositorio

```bash
git clone https://github.com/juliopez/Taller-Fundamentos-Data-Science-Python.git
cd Taller-Fundamentos-Data-Science-Python
```
### 2. Abrir los notebooks

Puedes abrir los notebooks:

- Localmente (Jupyter Notebook / VS Code), o  
- Directamente en **Google Colab**, recomendado para evitar configuraciones locales.

---

### 3. Revisar los datasets

Accede a la carpeta: `02_Datasets/`

Allí encontrarás los archivos `.csv` utilizados en cada sesión.

---

### 4. Seguir las instrucciones de cada notebook

Cada notebook contiene indicaciones, comentarios y pasos descritos en español para guiar el trabajo práctico.

---
## Autoría

**Autor:** Dr. Julio Lopez-Nunez  
**Institución:** Universidad de las Américas - Chile  

Para consultas o comentarios:  
📩 julio.lopez-nunez@uni-konstanz.de

