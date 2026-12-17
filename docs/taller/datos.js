window.TALLER = {
  "modules": [
    {
      "id": 1,
      "title": "Python y tablas",
      "desc": "Carga un archivo, explora sus columnas y aprende a trabajar con tablas en pandas.",
      "goals": [
        "Cargar y examinar un CSV.",
        "Seleccionar filas, columnas y grupos con pandas.",
        "Explicar qué representa cada variable antes de analizarla."
      ],
      "check": "¿Puedes describir una tabla y construir un resumen que responda una pregunta concreta?",
      "needs": "No necesitas programar antes. Para practicar, usa el notebook en Google Colab."
    },
    {
      "id": 2,
      "title": "Explorar y limpiar datos",
      "desc": "Pasa de una tabla desordenada a un conjunto que puedas estudiar con confianza.",
      "goals": [
        "Detectar faltantes, duplicados y valores fuera de rango.",
        "Describir distribuciones mediante gráficos.",
        "Justificar qué cambiaste y por qué."
      ],
      "check": "¿Puedes mostrar una anomalía, justificar cómo la trataste y comprobar que la corrección funcionó?",
      "needs": "Conviene saber cargar un CSV y seleccionar columnas con pandas."
    },
    {
      "id": 3,
      "title": "Primeros modelos",
      "desc": "Distingue regresión y clasificación y aprende a evaluar predicciones sin mezclar entrenamiento y prueba.",
      "goals": [
        "Distinguir una nota numérica de una etiqueta de aprobación.",
        "Separar entrenamiento y prueba antes de ajustar transformaciones.",
        "Interpretar el error de un modelo frente a un referente sencillo."
      ],
      "check": "¿Puedes explicar qué mide tu resultado y qué datos no vio el modelo durante el ajuste?",
      "needs": "Completa primero una exploración y limpieza sencilla.",
      "note": "En ambos cuadernos separas primero entrenamiento y prueba. El escalado y la codificación se ajustan solo con entrenamiento; la validación cruzada también deja la prueba fuera."
    },
    {
      "id": 4,
      "title": "Redes neuronales",
      "desc": "Conoce capas, activaciones y entrenamiento con un ejemplo de dígitos escritos a mano.",
      "goals": [
        "Interpretar qué cambia al ajustar la profundidad de una red.",
        "Distinguir entrenamiento, validación y prueba.",
        "Leer una curva de aprendizaje sin confundirla con desempeño en datos nuevos."
      ],
      "check": "¿Puedes explicar la diferencia entre ajustar bien los ejemplos conocidos y generalizar?",
      "needs": "Te ayudarán los conceptos de clasificación y evaluación del módulo anterior."
    },
    {
      "id": 5,
      "title": "Visión por computador y ética",
      "desc": "Observa cómo una red procesa imágenes, reutiliza una red preentrenada y examina el alcance de sus resultados.",
      "goals": [
        "Reconocer qué aprende una red convolucional.",
        "Diferenciar inferencia con pesos preentrenados de entrenar una nueva capa de salida.",
        "Reflexionar sobre sesgos y límites con ejemplos concretos."
      ],
      "check": "¿Puedes explicar qué clases conoce el modelo y de dónde salen sus predicciones?",
      "needs": "Abre la práctica principal en Colab y ejecútala con CPU. Los ejemplos están incluidos en el Taller y no tienes que subir archivos.",
      "note": "Haz primero la práctica de MobileNetV2. La CNN con MNIST es opcional y EfficientNetB0 se presenta como arquitectura, sin ejecutar un clasificador no entrenado."
    },
    {
      "id": 6,
      "title": "Proyecto integrador",
      "desc": "Lleva el proceso completo a un caso educativo con datos ficticios: pregunta, limpieza, análisis, modelo y reflexión.",
      "goals": [
        "Formular una pregunta y predecir la aprobación con una MLP binaria.",
        "Documentar limpieza, exploración y evaluación.",
        "Comunicar resultados, límites y posibles sesgos."
      ],
      "check": "¿Otra persona puede repetir tu trabajo y entender qué muestran y qué no muestran los resultados?",
      "needs": "Abre la plantilla en Colab: carga los datos ficticios STEM automáticamente y completa el análisis."
    }
  ],
  "resources": [
    {
      "id": "p1",
      "module": 1,
      "type": "Presentación",
      "title": "Python y tablas · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion1_Introduccion_Python.pdf"
    },
    {
      "id": "n1",
      "module": 1,
      "type": "Notebook",
      "title": "Python: introducción con ejemplos",
      "desc": "Primeros pasos con Python, pandas y un archivo CSV.",
      "path": "03_Notebooks/01_Sesion_01.ipynb"
    },
    {
      "id": "g1",
      "module": 1,
      "type": "Guía",
      "title": "Práctica de Python y tablas",
      "desc": "Ejercicio guiado para aplicar y explicar lo aprendido.",
      "path": "04_Ejercicios_Practicos/01_Sesion1_Guion_Practica.ipynb",
      "colab": true
    },
    {
      "id": "p2",
      "module": 2,
      "type": "Presentación",
      "title": "Explorar y limpiar datos · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion2_EDA.pdf"
    },
    {
      "id": "n2",
      "module": 2,
      "type": "Notebook",
      "title": "Exploración, calidad y visualización",
      "desc": "Carga, limpia y visualiza datos con pandas, Matplotlib y Seaborn.",
      "path": "03_Notebooks/02_Sesion_02.ipynb"
    },
    {
      "id": "g2",
      "module": 2,
      "type": "Guía",
      "title": "Práctica de limpieza",
      "desc": "Ejercicio guiado para aplicar y explicar lo aprendido.",
      "path": "04_Ejercicios_Practicos/02_Sesion2_Guion_Practica.ipynb",
      "colab": true
    },
    {
      "id": "p3",
      "module": 3,
      "type": "Presentación",
      "title": "Primeros modelos · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion3_ML.pdf"
    },
    {
      "id": "n3",
      "module": 3,
      "type": "Notebook",
      "title": "Regresión y clasificación",
      "desc": "Usa datos tabulares para ensayar modelos y leer métricas.",
      "path": "03_Notebooks/03_Sesion_03.ipynb"
    },
    {
      "id": "g3",
      "module": 3,
      "type": "Guía",
      "title": "Práctica de modelos tabulares",
      "desc": "Ejercicio guiado para aplicar y explicar lo aprendido.",
      "path": "04_Ejercicios_Practicos/03_Sesion3_Guion_Practica.ipynb",
      "colab": true
    },
    {
      "id": "p4",
      "module": 4,
      "type": "Presentación",
      "title": "Redes neuronales · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion4_DL.pdf"
    },
    {
      "id": "n4",
      "module": 4,
      "type": "Notebook",
      "title": "Entrenar una red neuronal",
      "desc": "Construye una MLP para clasificar dígitos.",
      "path": "03_Notebooks/04_Sesion_04.ipynb"
    },
    {
      "id": "g4",
      "module": 4,
      "type": "Guía",
      "title": "Práctica de capacidad de la red",
      "desc": "Ejercicio guiado para aplicar y explicar lo aprendido.",
      "path": "04_Ejercicios_Practicos/04_Sesion4_Guion_Practica.ipynb",
      "colab": true
    },
    {
      "id": "p5",
      "module": 5,
      "type": "Presentación",
      "title": "Visión por computador y ética · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion5_CNN.pdf"
    },
    {
      "id": "n5",
      "module": 5,
      "type": "Notebook",
      "title": "Práctica principal: MobileNetV2 y sus límites",
      "desc": "Ejecuta cuatro imágenes del Taller y explica un acierto y un error. No necesitas subir archivos ni entrenar.",
      "path": "03_Notebooks/05_Sesion_05.ipynb"
    },
    {
      "id": "g5",
      "module": 5,
      "type": "Notebook",
      "title": "Extensión opcional: CNN con MNIST",
      "desc": "Entrena y compara dos CNN pequeñas. Incluye una lectura sobre cómo se adaptaría EfficientNetB0.",
      "path": "04_Ejercicios_Practicos/05_Sesion5_Guion_Practica.ipynb"
    },
    {
      "id": "p6",
      "module": 6,
      "type": "Presentación",
      "title": "Proyecto integrador · presentación",
      "desc": "Material visual para acompañar los conceptos y el trabajo del módulo.",
      "path": "01_Presentaciones/Sesion6_Proyecto-Final.pdf"
    },
    {
      "id": "descriptor",
      "module": 0,
      "type": "Presentación",
      "title": "Descriptor del Taller",
      "desc": "Propósito, contenidos y contexto del material original.",
      "path": "00_Documentacion/Descriptor-Taller.pdf"
    },
    {
      "id": "csv-py",
      "module": 1,
      "type": "Dataset",
      "title": "Tabla pequeña para comenzar",
      "desc": "Un CSV sencillo para practicar la carga y la inspección de columnas.",
      "path": "02_Datasets/Ejemplo1.csv"
    },
    {
      "id": "csv-base",
      "module": 1,
      "type": "Dataset",
      "title": "Datos de estudiantes · práctica tabular",
      "desc": "Archivo utilizado por la guía de Python y tablas.",
      "path": "02_Datasets/datos_estudiantes_200.csv"
    },
    {
      "id": "csv-eda",
      "module": 2,
      "type": "Dataset",
      "title": "Tabla para explorar y limpiar",
      "desc": "Incluye faltantes y formatos mixtos para practicar decisiones de limpieza.",
      "path": "02_Datasets/Ejemplo2.csv"
    },
    {
      "id": "csv-eda2",
      "module": 2,
      "type": "Dataset",
      "title": "Datos de estudiantes · variante EDA",
      "desc": "Conjunto para trabajar con duplicados, formatos, nulos y visualizaciones.",
      "path": "02_Datasets/datos_estudiantes_200_eda.csv"
    },
    {
      "id": "csv-ml",
      "module": 3,
      "type": "Dataset",
      "title": "Datos para los primeros modelos",
      "desc": "Usa este nombre de archivo en el cuaderno de regresión y clasificación.",
      "path": "02_Datasets/datos_estudiantes_practica.csv"
    },
    {
      "id": "img",
      "module": 5,
      "type": "Dataset",
      "title": "Imágenes para experimentar",
      "desc": "Muestras para explorar las predicciones de MobileNetV2; no son un conjunto de entrenamiento etiquetado.",
      "path": "05_Imagenes/",
      "directory": true
    },
    {
      "id": "stem",
      "module": 6,
      "type": "Dataset",
      "title": "Datos ficticios de aprendizaje STEM",
      "desc": "Datos tabulares para un proyecto de rendimiento académico con variables de ejemplo.",
      "path": "02_Datasets/datos_taller_integrador_STEM.csv"
    },
    {
      "id": "plantilla",
      "module": 6,
      "type": "Notebook",
      "title": "Plantilla para el proyecto integrador",
      "desc": "Punto de partida editable para predecir la aprobación. Incluye secciones por completar.",
      "path": "06_Actividad_Final/Taller_Integrador_STEM_PLANTILLA.ipynb"
    },
    {
      "id": "guia-stem",
      "module": 6,
      "type": "Guía",
      "title": "Diccionario y orientaciones del caso STEM",
      "desc": "Revisa el diccionario, la ruta principal de aprobación y las extensiones opcionales.",
      "path": "06_Actividad_Final/README.md"
    },
    {
      "id": "rubrica",
      "module": 6,
      "type": "Guía",
      "title": "Criterios para revisar tu proyecto",
      "desc": "Usa la pauta como autoevaluación: datos, análisis, modelo y reflexión.",
      "path": "06_Actividad_Final/RUBRICA.md"
    },
    {
      "id": "apuntes",
      "module": 0,
      "type": "Guía",
      "title": "Apuntes de apoyo",
      "desc": "Material de consulta; algunas ilustraciones del cuaderno requieren archivos que se cargan por separado.",
      "path": "Apuntes_Clases.ipynb"
    }
  ]
};
