# Inventario visual v0.2

Fuente: Cada concepto del machine learning.mp4 (713,8 s). Muestreo de fotogramas cada 12 segundos; narración no transcrita. Las explicaciones son complementarias, no citas del video.

- **Fundamentos**: Aprender una función a partir de ejemplos en lugar de programar reglas explícitas. Supervisado: pares (x,y); no supervisado: x sin etiquetas.
- **Regresión lineal y múltiple**: Predice valores continuos: ŷ = β₀ + Σ βⱼxⱼ. Minimiza el error cuadrático; ejemplo: precio de vivienda.
- **Logística**: p = 1/(1+exp(−z)); un umbral convierte la probabilidad en clase.
- **KNN**: Distancia euclidiana, votación de K vecinos. K pequeño puede sobreajustar; K grande puede suavizar demasiado.
- **SVM**: Hiperplano w·x+b=0; maximiza margen. Los vectores de soporte determinan la frontera; un kernel permite fronteras no lineales.
- **Naive Bayes**: P(C|x) ∝ P(C) ∏ P(xⱼ|C), bajo independencia condicional. Ejemplo: correo spam.
- **Árboles**: Dividen datos por características; Gini = 1−Σpᵢ². Limitar profundidad ayuda a controlar sobreajuste.
- **Random Forest**: Combina árboles entrenados con muestras y subconjuntos de características aleatorios; votación o promedio.
- **Boosting**: Combina modelos secuencialmente para corregir errores; en gradient boosting se ajustan gradientes negativos de la pérdida.
- **Redes neuronales**: Capas: a = f(Wx+b). ReLU = max(0,z). Retropropagación calcula gradientes y el optimizador actualiza pesos para reducir pérdida.
- **K-Means**: Asigna cada punto al centroide más cercano y recalcula medias; minimiza suma de distancias cuadráticas intragrupo.
- **PCA**: Proyecta datos centrados sobre direcciones ortogonales de máxima varianza. La varianza explicada orienta cuántos componentes conservar.
- **Semisupervisado**: Combina pocos ejemplos etiquetados y muchos sin etiqueta; ejemplo: clasificación de reseñas.
- **Refuerzo**: Agente elige acciones en un entorno y aprende a maximizar recompensa acumulada; ejemplo: AlphaGo.

Pendiente: cotejo íntegro de narración y validación en navegador.