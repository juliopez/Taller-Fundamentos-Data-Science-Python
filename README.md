# Taller Fundamentos de Data Science con Python

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.18705759.svg)](https://doi.org/10.5281/zenodo.18705759)
[![Licencia del Taller: CC BY 4.0](https://img.shields.io/badge/licencia-CC--BY%204.0-lightgrey)](LICENSE)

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
## Flujo del curso

## Flujo del curso

```mermaid
flowchart TD
A[Introducción a Data Science] --> B[Python para análisis de datos]
B --> C[Manipulación de datos con Pandas]
C --> D[Visualización de datos]
D --> E[Introducción a Machine Learning]
E --> F[Entrenamiento de modelos]
F --> G[Evaluación de modelos]
G --> H[Actividad final del taller]
```

## Estructura de carpetas del repositorio

```text
Taller-Fundamentos-Data-Science-Python/
│
├── README.md
├── LICENSE
│
├── 00_Documentacion/
│   └── Descriptor-Taller.pdf
├── 01_Presentaciones/
│   ├── Sesion1_Introduccion_Python.pdf
│   ├── Sesion2_EDA.pdf
│   ├── Sesion3_ML.pdf
│   ├── Sesion4_DL.pdf
│   ├── Sesion5_CNN.pdf
│   └── Sesion6_Proyecto-Final.pdf
│
├── 02_Datasets/
│   ├── datos_estudiantes_200.csv
│   ├── datos_estudiantes_200_eda.csv
│   ├── datos_estudiantes_practica.csv
│   ├── datos_taller_integrador_STEM.csv
│   ├── Ejemplo1.csv
│   └── Ejemplo2.csv
│
├── 03_Notebooks/
│   ├── 01_Sesion_01.ipynb
│   ├── 02_Sesion_02.ipynb
│   ├── 03_Sesion_03.ipynb
│   ├── 04_Sesion_04.ipynb
│   └── 05_Sesion_05.ipynb
│
├── 04_Ejercicios_Practicos/
│   ├── 01_Sesion1_Guion_Practica.ipynb
│   ├── 02_Sesion2_Guion_Practica.ipynb
│   ├── 03_Sesion3_Guion_Practica.ipynb
│   ├── 04_Sesion4_Guion_Practica.ipynb
│   └── 05_Sesion5_Guion_Practica.ipynb
│
├── 05_Imagenes/
│   └── Set Imágenes para Clasificación
│
└── 06_Actividad_Final/
    ├── README.md
    ├── Taller_Integrador_STEM_PLANTILLA.ipynb
    └── RUBRICA.md
```
---
## Descripción de cada carpeta

### **01_Presentaciones/**
Presentaciones de cada sesión en formato **PDF**, pensadas para consulta posterior al taller.

---

### **02_Datasets/**
Conjuntos de datos de ejemplo utilizados en las actividades prácticas.  
Incluye solo datos **anonimizados o sintéticos**, aptos para uso docente.

---

### **03_Notebooks/**
Notebooks base empleados durante las sesiones:

- **Sesión 1:** Introducción a Python y manipulación básica de datos.  
- **Sesión 2:** Análisis Exploratorio de Datos (EDA) y visualización.  
- **Sesión 3:** Modelos de Machine Learning clásicos.  
- **Sesión 4:** Redes neuronales MLP con TensorFlow/Keras.  
- **Sesión 5:** práctica con MobileNetV2, evaluación crítica de resultados y extensión opcional con MNIST y lectura de EfficientNetB0.  
- **Sesión 6:** Taller integrador y mini–proyecto de Ciencia de Datos.

Cada notebook incluye instrucciones y comentarios en español.

---

### **04_Ejercicios_Practicos/**
Notebook con ejercicios prácticos para cada sesión del curso.

---

### **05_Imagenes/**
Muestras para la práctica de inferencia de la sesión 5; no forman un conjunto etiquetado para entrenamiento.

---

### **06_Actividad_Final/**
Material asociado al taller integrador:

- Diccionario de datos.  
- Notebook plantilla para el proyecto.  
- Rúbrica o criterios de evaluación.

---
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

