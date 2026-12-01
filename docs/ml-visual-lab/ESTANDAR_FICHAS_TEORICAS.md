# Estándar de elaboración y revisión de fichas teóricas — ML Visual Lab

Fecha: 30 de noviembre de 2026.
Referencia: ficha de regresión lineal simple y múltiple, revisada iterativamente con el responsable del curso.
Alcance: las 14 fichas del atlas. Este documento regula la teoría; no sustituye la rúbrica de los 21 laboratorios.

## 1. Prioridad y autorización
Completar primero las fichas teóricas. Diferir la revisión y modificación de visualizaciones, animaciones y laboratorios a una segunda etapa. Preservar los recursos existentes. No pasar a otra ficha sin autorización expresa del responsable. La referencia de regresión no implica certificación integral ni aprobación automática de las restantes. No cambiar la configuración de Pages.

## 2. Estructura de referencia
| Sección | Requisito |
|---|---|
| Caso de aplicación | Situación breve, concreta y comprensible; problema y datos suficientes. |
| Pregunta y respuesta | Mostrar qué resuelve el modelo, con resultado verificable antes de tecnicismos. |
| El modelo en palabras simples | Síntesis intuitiva después del caso y su respuesta, antes de la definición formal; lenguaje accesible, mismo caso, aprendizaje y predicción, frase final de esencia. |
| Definición y funcionamiento | Identificar paradigma, tipo de tarea, entradas, salida, objetivo, mecanismo y predicción. |
| Extensiones, variantes y generalización | Identificar explícitamente las generalizaciones relevantes del modelo desde su configuración básica; desarrollar su necesidad, funcionamiento, formalización, aprendizaje y predicción con el mismo caso conductor. |
| Formalización | Desarrollar ecuaciones centrales por etapas, con símbolos, índices, límites e interpretación. |
| Conceptos clave | Definir vocabulario en el contexto del mismo caso. |
| Características y funcionamiento del modelo | Profundizar con ejemplos calculados, decisiones y diferencias relevantes, sin duplicar párrafos. |
| Fundamento matemático | Incluir fundamentos adicionales pertinentes; integrar con formalización si repetiría contenido. |
| Parámetros y decisiones de modelado | Separar parámetros aprendidos, hiperparámetros y decisiones de diseño; explicar efectos. |
| Limitaciones y cómo detectarlas | Explicar cuándo falla, por qué, cómo diagnosticar y, cuando corresponda, cómo mitigar. |
| Acceso a experimentación | Mantener enlaces existentes; botones diferenciados para variantes cuando proceda. |

La secuencia es una referencia adaptable, no una plantilla rígida. No inventar entrenamiento iterativo en algoritmos que no lo requieren. No forzar variantes, fórmulas o secciones vacías. Preservar todos los conceptos teóricos de la fuente original y su trazabilidad documental, sin referencias a la narración en la ficha.

## 3. Criterios derivados de las correcciones de regresión
- Un único caso conductor. En regresión: heladería, temperatura, ventas; ampliar con humedad u otros predictores sin cambiar de problema. Evitar mezclar viviendas, notas y helados.
- Comenzar por el problema y su respuesta, no por una ecuación abstracta. En el ejemplo: seis pares (20,80), (22,105), (24,115), (26,145), (28,155), (30,180); a 27 °C se estiman 149,43 helados. Pendiente 68/7; intercepto -790/7; a 26 °C predicción 139,71 y residuo 5,29.
- Narrativa progresiva: qué es, para qué sirve, cómo funciona, cómo se ajusta si corresponde y cómo predice. Diferenciar método de ajuste de modelo. En regresión, mínimos cuadrados analíticos y descenso de gradiente son alternativas para minimizar SSE/MSE.
- Explicar las transiciones: una entrada y una salida (recta), dos entradas y una salida (plano), tres o más entradas (hiperplano). Explicar el número de parámetros y qué significa cada coeficiente.
- Evitar repetir la definición antes y después de un subtítulo. Ordenar de lo simple a lo complejo. No introducir detalles de escalado, normalización o controles antes de explicar el mecanismo; reservar detalles específicos de implementación al laboratorio.
- Fórmulas centrales en bloques KaTeX independientes, con explicación, símbolos, índices, límites de sumatorias, unidades e interpretación. Diferenciar ecuación del modelo, residuo, pérdida y optimización. Verificar aritmética y notación; distinguir error vertical de distancia perpendicular.
- Conceptos clave aplicados al caso. No limitarse a un glosario genérico.
- Parámetros e hiperparámetros: qué se aprende, qué se configura, cómo afecta el resultado y cuándo aplica. No confundir tasa de aprendizaje con coeficientes.
- Limitaciones concretas y diagnóstico: linealidad/residuos, atípicos/influencia, extrapolación/rango, variables omitidas, multicolinealidad, generalización y causalidad. Adaptar a cada algoritmo; no copiar estas limitaciones indiscriminadamente.
- Lenguaje autónomo dirigido al estudiante. Eliminar títulos y frases editoriales como «ampliación académica», «desarrollo pedagógico y precisión técnica» o «a continuación se explica el fundamento técnico». Usar encabezados disciplinares. Evitar advertencias redundantes; conservar transparencia sobre datos sintéticos de forma breve cuando sea pertinente y tratar incertidumbre en limitaciones.
- Navegación transversal obligatoria: al seleccionar cualquiera de las 14 opciones del mapa, mostrar su ficha y desplazar automáticamente la página al inicio del contenido teórico, respetando la preferencia de movimiento reducido. Mantener botones de acceso coherentes, con dimensiones iguales cuando existan varias opciones y adaptación móvil. No revisar visualizaciones ni laboratorios en esta etapa.

## 4. Protocolo de revisión de cada ficha
1. Leer ficha vigente y documentación de cobertura de la fuente original.
2. Inventariar conceptos obligatorios y detectar omisiones, errores, redundancias y saltos narrativos.
3. Proponer caso conductor, pregunta y respuesta, y estructura adaptada al algoritmo.
4. Desarrollar teoría con precisión y comprobar ejemplos numéricos independientemente.
5. Revisar coherencia del caso, títulos, fórmulas, parámetros, limitaciones y cobertura.
6. Presentar propuesta al responsable; incorporar cambios autorizados sin alterar otras fichas ni laboratorios.
7. Registrar commit, cambios, verificaciones y pendientes; compartir URL pública. Esperar despliegue antes de atribuir problemas a código.
8. No avanzar hasta autorización expresa.

## 5. Lista de comprobación antes de solicitar aprobación
- [ ] Cobertura de todos los conceptos originales, sin omisiones.
- [ ] Caso breve, pregunta y respuesta comprobable.
- [ ] Definición del paradigma, tarea, entradas y salida.
- [ ] Mecanismo explicado con secuencia natural y variantes pertinentes.
- [ ] Generalizaciones relevantes identificadas y desarrolladas, no solo enumeradas; explicar qué cambia en entradas, salidas, parámetros, ecuaciones, aprendizaje y decisión, según corresponda. Si no aplica, justificarlo en la documentación de revisión.
- [ ] Ejemplos coherentes con el caso y cálculos verificados.
- [ ] Ecuaciones centrales separadas y símbolos definidos.
- [ ] Parámetros, hiperparámetros y decisiones diferenciados.
- [ ] Limitaciones con diagnóstico específico.
- [ ] Encabezados disciplinares y ausencia de comentarios editoriales.
- [ ] Sin duplicaciones innecesarias ni cambios ajenos al alcance.
- [ ] Al seleccionar la opción del mapa, se muestra la ficha correcta y la página se desplaza automáticamente a su inicio; comprobar también movimiento reducido y botones de acceso existentes. No acreditar validación visual sin prueba en navegador.
- [ ] Trazabilidad, revisión de código y estado de despliegue registrados.
- [ ] Aprobación explícita del responsable antes de pasar a otra ficha.

## 6. Estado de referencia y pendientes
La ficha de regresión fue revisada en sucesivas iteraciones: caso, conceptos, parámetros, limitaciones, narrativa simple/múltiple, formalización, encabezados, navegación y botones. La inspección del HTML vigente confirma esas modificaciones. Persisten posibles redundancias entre «Formalización» y «Fundamento matemático» y entre explicaciones de residuos; no se modifican sin revisión autorizada. La ficha no declara explícitamente el origen sintético de los seis pares tras retirar una advertencia extensa; conviene resolverlo con una indicación breve en una revisión futura. No se ha realizado una auditoría integral de cobertura ni renderización de todas las fórmulas en navegador en esta etapa.

Pendientes diferidos: coherencia de datos teoría/laboratorio, Plotly y zoom, más predictores, auditoría de visualizaciones y laboratorios, pruebas reales y certificación v2.0. No se consideran cerrados por completar la teoría.

## 7. Historial y referencias
- 62b3379: definición narrativa.
- 826f9b6: ampliación múltiple y laboratorio (trabajo experimental diferido).
- 6e352a4: limpieza editorial y botones.
- 46f0063: desplazamiento a ficha.
- 8bf3adf: transición simple/múltiple.
- 52ebb15: formalización en cinco apartados.
- eb3e9cb: encabezado disciplinar.
- 437abb9: dimensiones de botones, confirmadas posteriormente por el usuario.

Documentos relacionados: [Estándar de laboratorios](ESTANDAR_CALIDAD_LABORATORIOS.md), [Plan de homologación](PLAN_HOMOLOGACION_V20.md), [Auditoría del bloque 1](AUDITORIA_BLOQUE_1.md).

## 8. Generalización del modelo — ampliación del 30 de noviembre
Criterio obligatorio para cada ficha: partir de la configuración más sencilla e identificar las extensiones relevantes antes de redactar. No limitarse a nombrarlas. Mantener el caso conductor y explicar necesidad, mecanismo, ecuaciones, parámetros, ajuste, predicción y limitaciones específicas cuando corresponda. Verificar ejemplos numéricos. Distinguir dimensiones de generalización: número de predictores, clases de salida, estructura del modelo u otras pertinentes; no confundirlas ni inventar variantes. Registrar las extensiones adicionales a la fuente original como ampliaciones académicas en la documentación, no en los encabezados de la ficha.

Referencias concretas: regresión lineal simple → múltiple → p predictores (recta, plano, hiperplano); regresión logística binaria → multinomial (Softmax, pérdida multiclase y decisión por máxima probabilidad) y ordinal (categorías ordenadas), además de múltiples predictores. La analogía es pedagógica, no matemática. La ficha logística se actualizó en d8d1cda; cálculos binario y Softmax verificados, renderizado pendiente. No avanzar a otra ficha sin autorización.

## 9. Registro de revisión: regresión logística
Versión completa publicada en d78cabc (30 noviembre). Se añadió tabla sintética de ocho registros, distinguiendo coeficientes ilustrativos de entrenamiento real; se desarrollaron clasificación binaria, multinomial y ordinal con formalización, predicción, aprendizaje, supuestos y comparación de parámetros libres. Verificación numérica: sigmoide(1,4)=0,8021838886; Softmax(0,1,2)=(0,0900305732;0,2447284711;0,6652409558); ordinal con cortes 0 y 2 y puntuación 1,4=(0,1978161114;0,4478401948;0,3543436938). Sintaxis JS validada. Solo se modificó la ficha logística; visualizaciones y laboratorios diferidos. Cobertura contrastada con ficha previa; transcripción original no reabierta en esta revisión. Pendiente comprobación visual tras despliegue y aprobación del responsable.

## 10. Navegación común obligatoria — 30 noviembre
El responsable exige el mismo comportamiento de navegación en todas las fichas. Se elimina la condición exclusiva de regresión lineal del manejador de selección del mapa. Las 14 opciones comparten desplazamiento automático al inicio de #focus tras elegir la ficha. Prueba aislada del manejador: 14 opciones seleccionadas, 14 llamadas a scrollIntoView; sintaxis JS válida. Pendiente prueba visual en navegador tras despliegue. No se modifica contenido de otras fichas ni laboratorios.

## 11. Matriz maestra de autocontrol — obligatoria para las 14 fichas
Esta matriz consolida los requisitos anteriores, los acuerdos de regresión y los requisitos de interfaz de PLAN_MAESTRO_UX_UI, DISENO_V11–V19, AUDITORIA_FORMULAS y AUDITORIA_V20. Prevalece sobre listas abreviadas. Los requisitos de visualizaciones y motores quedan diferidos; se comprueba únicamente que sus accesos existentes se preservan. No es necesario solicitar aprobación separada para aplicar un requisito ya acordado dentro de la ficha autorizada.

| ID | Dimensión | Control y evidencia esperada |
|---|---|---|
| T01 | Cobertura | Cotejar INVENTARIO y TRAZABILIDAD con la fuente original disponible; registrar concepto→apartado. Si falta fuente, marcar pendiente, no declarar cobertura total. |
| T02 | Caso | Un caso conductor realista, datos suficientes, unidades, etiquetas y origen sintético explícito si aplica. En cada variante explicitar la continuidad de la tarea, qué predictor cambia y qué variable objetivo permanece; justificar cualquier cambio de objetivo. |
| T03 | Pregunta y respuesta | Resultado inicial verificable, coherente con datos y parámetros; distinguir ejemplo fijado de modelo entrenado. |
| T04 | Definición | Paradigma, tarea, entradas, salidas, objetivo, diferencias respecto de modelos próximos. |
| T05 | Mecanismo | Secuencia de ajuste y predicción o cálculo sin entrenamiento; explicar qué ocurre y por qué. |
| T06 | Generalización | Identificar variantes relevantes antes de escribir; desarrollar cambios en entradas, salidas, parámetros, ajuste, decisión y supuestos; ejemplo por variante cuando pertinente. |
| T07 | Dimensionalidad | Explicar número de variables, clases, parámetros y representación cuando corresponda; no confundir dimensiones. |
| T08 | Conceptos | Definir conceptos, siglas e hiperparámetros antes de su primer uso; explicar secuencia de decisión con datos y conteos concretos antes de tecnicismos; conservar todos los conceptos narrados. |
| T09 | Matemática | Ecuaciones centrales separadas, KaTeX; definir símbolos, índices, sumatorias, unidades y complejidad computacional (p. ej. O(nd)), interpretar su efecto contextual; no duplicar fundamento. |
| T10 | Cálculos | Recalcular independientemente ejemplos, redondeo, coherencia de tablas, probabilidades y condiciones de validez. |
| T11 | Decisiones | Separar parámetros aprendidos, hiperparámetros, decisiones de diseño y de inferencia mediante viñetas HTML (ul/li), con etiquetas destacadas; explicar efectos y aplicabilidad. |
| T12 | Limitaciones | Supuestos, fallos, diagnóstico y mitigación; distinguir ajuste de generalización y asociación de causalidad cuando aplique. |
| T13 | Redacción | Español disciplinar, títulos informativos, secuencia simple→compleja; sin referencias editoriales ni a narración, sin redundancias. |
| T14 | Síntesis intuitiva | Panel común después del caso y antes de definición; lenguaje sin formación matemática, mismo caso, aprendizaje y predicción, 100–150 palabras orientativas, cierre En esencia; precisión conceptual. |
| U01 | Presentación | Mismos tokens, jerarquía h3/h4/h5, márgenes, tipografía, paneles, listas y tablas; no estilos particulares innecesarios.; cierre obligatorio con atlas-notes y dos div hijos: parámetros y limitaciones, dos columnas cuando el ancho lo permita y apilado responsivo; conservar listas. |
| U02 | Selección | Cada opción del mapa muestra título y contenido correctos, estado seleccionado único y foco en ficha; 14 opciones conservadas. |
| U03 | Desplazamiento | Cada selección lleva al inicio de la ficha; verificar cambio entre fichas largas, repetición de selección, teclado y movimiento reducido. |
| U04 | Paridad de vistas | Atlas y explorador muestran el mismo contenido fuente; fórmulas y tablas no se pierden al clonar; búsqueda sin acentos y enlaces existentes preservados. |
| U05 | Acceso a laboratorio | Botones existentes visibles solo si corresponde, texto claro y destino correcto; acceso en una interacción. No crear ni modificar motores en fase teórica. |
| U06 | Botones | Si hay varios destinos, igual ancho/alto, alineación, tipografía, margen y padding; comprobar estilos computados y apilado móvil. No crear botones a simuladores inexistentes. |
| U07 | Responsive | Comprobar 320, 480, 768, 1440 y 1920 px; sin desbordamiento de página; scroll local para tablas y ecuaciones largas. |
| U08 | Accesibilidad | Teclado, foco visible, orden lógico, aria-pressed, encabezados, contraste, objetivos táctiles ≥44 px y movimiento reducido; no declarar WCAG sin auditoría. |
| U09 | Render matemático | Comprobar KaTeX en atlas y explorador: raíces con radicando visible, fracciones, sumatorias, exponentes y subíndices completos; sin TeX crudo si CDN disponible; fallback legible. Aislar SVG matemáticos de estilos globales y fondos opacos, incluidos tokens.css. |
| U10 | Integración | Preservar mapa, hash, búsqueda, comparador, actividades, ruta y enlaces a ficha; no cambiar inventario ni configuración Pages. |
| U11 | Ilustración conceptual | Al menos una figura SVG estática por ficha, centrada, ancho máximo 480 px y alto máximo 240 px, responsiva, junto a la explicación pertinente; datos, ejes, etiquetas y resultados coherentes; role img, descripción alternativa y pie explicativo; verificar en atlas y explorador.; representar preferentemente el mecanismo del modelo y sus etapas, no solo el resultado de predicción. |
| V01 | Alcance | Diff limitado a ficha autorizada y componentes comunes autorizados; conservar otras fichas y motores; registrar excepción. |
| V02 | Prueba estática | Sintaxis JS, HTML, IDs, destinos, inventario 14/21 y ausencia de encabezados editoriales en ficha intervenida. |
| V03 | Prueba funcional | Ejecutar navegador real si disponible; verificar consola, selección, scroll, botones, tamaños y contenido íntegro de cada fórmula, en ambas vistas. Sintaxis y pruebas simuladas no acreditan renderizado. Registrar evidencia o bloqueo; no declarar resuelto un defecto visual sin confirmación. |
| V04 | Despliegue | Registrar SHA y comprobar ejecución Pages correspondiente antes de revisar URL; si no se puede verificar, declarar pendiente, no aplicar parches por caché. |
| V05 | Evidencia | Registrar por criterio estado, evidencia, limitación y acción; segunda pasada independiente del primer borrador; no marcar cumple sin evidencia. |
| V06 | Entrega | Compartir URL pública, commit, cambios y pendientes; no pedir al responsable que haga controles técnicos rutinarios. Solicitar aprobación académica antes de siguiente ficha. |

### Puerta de entrega
Antes de entregar, completar los 31 controles con estado VERIFICADO, INCUMPLE, PENDIENTE DE EVIDENCIA o NO APLICA (justificado). Resolver incumplimientos dentro del alcance antes de presentar; si un bloqueo impide probar, indicar exactamente qué falta y no afirmar homologación completa. Separar revisión académica, estática, funcional y despliegue. No utilizar la aprobación del responsable como sustituto de las pruebas técnicas. La segunda revisión debe contrastar el HTML final y el diff con esta matriz, no solo el borrador. Cualquier nueva observación transversal se incorpora a la matriz y se revisa su impacto sobre fichas ya intervenidas; aplicar correcciones comunes autorizadas una sola vez. No avanzar de ficha sin autorización.

### Fuentes de control
- INVENTARIO.md y TRAZABILIDAD_V010.md: cobertura visual y narrativa; no sustituyen cotejo de la fuente original.
- PLAN_MAESTRO_UX_UI.md, DISENO_V11.md, DISENO_V12.md, DISENO_V13.md, DISENO_V14.md, DISENO_V16.md, DISENO_V17.md, DISENO_V18.md y DISENO_V19.md: diseño, navegación, fórmulas, accesibilidad e integraciones.
- AUDITORIA_FORMULAS.md y AUDITORIA_V20.md: pruebas y bloqueantes; v2.0 sigue NO-GO.
- ESTANDAR_CALIDAD_LABORATORIOS.md y PLAN_HOMOLOGACION_V20.md: alcance diferido.

## 12. Autocontrol Naive Bayes — 30 noviembre
Implementación 8c74d5e y ajuste de posteriores. T01 PENDIENTE: INVENTARIO y TRAZABILIDAD cotejados (actualización, frecuencias, gratis/urgente/premio, independencia condicional), transcripción original no reabierta. T02–T13 VERIFICADO por inspección de contenido y cálculos: Bernoulli 0,99337748; Gaussian 0,83125317; Multinomial 0,559513; Categorical 0,722581; Complement puntuaciones 2,464287 y 1,819636. U01 PENDIENTE estilos computados; U02–U06 PENDIENTE navegador, mecanismo común de scroll conservado y accesos no modificados; U07–U10 PENDIENTE pruebas responsive, accesibilidad, KaTeX e integración real. V01 VERIFICADO reemplazo delimitado a ficha; V02 PENDIENTE auditoría HTML/IDs/21 destinos completa (JS sintácticamente válido, 14 detalles); V03–V04 PENDIENTE navegador y despliegue; V05 VERIFICADO segunda lectura y comprobación numérica, estados registrados; V06 VERIFICADO entrega de URL y pendientes, aprobación académica pendiente. No se certifica homologación integral ni se modifica laboratorio.

## 12. Continuidad del caso y presentación de parámetros
- T02/T06: cada transición a una variante debe indicar explícitamente qué cambia en los predictores, representación o salida y qué permanece del caso. No presentar un predictor categórico como si fuera una nueva variable objetivo. Si se simplifica a un predictor, declararlo.
- T11/U01: la sección Parámetros y decisiones de modelado utiliza viñetas, una por categoría pertinente, con etiqueta destacada y explicación de efectos. No agrupar categorías en un párrafo continuo. Verificar estructura HTML en la segunda revisión.
- Aplicado a Naive Bayes: tipo de adjunto como predictor de spam/legítimo; parámetros en cuatro viñetas. Recalculadas posteriores Multinomial, Gaussian y Categorical; sintaxis JS válida. Prueba visual y despliegue pendientes. Revisar impacto en fichas anteriores cuando se autorice su ajuste.

## 13. Síntesis intuitiva obligatoria
Todas las fichas incluyen «El modelo en palabras simples» inmediatamente después del caso, pregunta y respuesta y antes de la definición formal. Usar un panel común con las clases math-panel intuitive-summary, encabezado h4, explicación y cierre destacado «En esencia:». Extensión orientativa 100–150 palabras; lenguaje accesible a estudiantes de primer año sin formación matemática, sin fórmulas ni tecnicismos sin explicar. Mantener el caso conductor y explicar cómo aprende (si corresponde), cómo predice o qué resuelve, sin prometer certeza ni introducir errores. No sustituye la definición formal. Añadir control T14 a la matriz: verificar presencia, posición, accesibilidad lingüística, fidelidad conceptual, continuidad, extensión orientativa y cierre; U01 verifica identidad visual común. La puerta de entrega comprende ahora 30 controles. Aplicado retroactivamente a regresión lineal y múltiple, logística y Naive Bayes; sintaxis JS y presencia de tres paneles comprobadas. Renderizado real y despliegue pendientes. No se modifican laboratorios ni visualizaciones.

## 14. Registro KNN — 30 noviembre
Implementación 9a930fd. Segunda lectura del HTML publicado: síntesis intuitiva en panel común, viñetas de parámetros, cuatro extensiones, ausencia de encabezados editoriales, 14 detalles y manejador común de scroll conservados; sintaxis JS válida. T01 PENDIENTE: cotejados INVENTARIO y TRAZABILIDAD (instancias, rock/pop, ritmo/energía, K=5 voto 4:1, K=1 atípico, sobreajuste, subajuste, validación), no reabierta transcripción original. T02–T14 VERIFICADOS por contenido y cálculo: vecinos E,A,C,B,D, distancias 0,223607; 0,921954; 1,118034; 1,204159; 1,5; pesos rock 3,473093 y pop 4,452225; regresión 70 y 61,384997. Extensiones académicas: métricas, escalado, multiclase, ponderación, regresión y diagnóstico. U01–U10 PENDIENTES DE EVIDENCIA en navegador (estructura y navegación común preservadas estáticamente). V01 VERIFICADO: reemplazo delimitado a KNN; V02 PENDIENTE auditoría integral de HTML/IDs/21 destinos, sintaxis y 14 fichas comprobadas; V03–V04 PENDIENTES navegador y Pages; V05 VERIFICADO segunda inspección y registro de estados; V06 entrega URL y pendientes, aprobación académica pendiente. No se certifica homologación integral. No se modifican otras fichas ni laboratorios.

## 15. Definición previa y visibilidad matemática
- T08: definir conceptos, siglas e hiperparámetros antes de su primera utilización, incluso en el caso inicial.
- T09: explicar símbolos, índices y notación de complejidad computacional, con interpretación contextual.
- U09/V03: verificar visualmente contenido íntegro de raíces, fracciones, sumatorias, exponentes y subíndices en atlas y explorador; sintaxis válida no acredita renderizado. Evitar reglas SVG globales que interfieran con KaTeX.
- KNN: definición de K antes de respuesta, explicación O(nd), exclusión de SVG de KaTeX de dos reglas globales de gráficos. Causa CSS probable, no confirmada en navegador. Doce expresiones conservadas; sintaxis JS válida. Prueba visual y despliegue pendientes. Corrección CSS común autorizada para renderizado, sin cambiar contenido de otras fichas ni laboratorios. Se mantienen 30 controles.

## 16. Corrección de votación y raíces KNN
T08: explicar la secuencia de decisión con conteos concretos antes de introducir terminología técnica; K=5, cuatro rock y un pop, mayoría 4>1. U09/V03: la primera exclusión SVG no resolvió el defecto observado por el responsable. Segunda inspección identificó regla adicional svg{background:var(--bg)} en styles/tokens.css; se aplica fondo transparente explícito a SVG KaTeX después de cargar tokens, sin alterar dimensiones propias del motor ni gráficos. Causa probable: fondo opaco sobre radicando. Pendiente confirmación visual real y despliegue; no declarar resuelto hasta comprobar. Sintaxis JS válida.

## 17. Consolidación transversal de controles
Las observaciones de KNN de las secciones 15–16 quedan integradas directamente en T08, T09, U09 y V03 de la matriz maestra, aplicables a todas las fichas posteriores. Mantener 30 controles; comprobarlos sobre el HTML final y registrar estados individuales antes de entregar. No confundir aprobación académica con evidencia técnica. No se cambia la aplicación en esta consolidación documental; confirmación visual de raíces aún no acreditada en navegador por el asistente.

## 18. Registro de desarrollo SVM
Commit de ficha dc6693039ec2240e0af445e96a870b2725efbfd4. Fuente: transcripción aportada por responsable 04:39.300–05:53.100. T01: VERIFICADO contra texto: frontera y separación óptima, margen máximo, generalización matizada, vectores de soporte y eliminación condicionada de puntos, círculos concéntricos, transformación 2D→3D, plano separador y kernel. Ampliaciones académicas diferenciadas: margen blando, C, holguras, dual, kernels lineal/polinomial/RBF, gamma, multiclase, SVR, escalamiento, coste y equidad.
Segunda lectura del HTML publicado: T02–T14 VERIFICADO por inspección de contenido y cálculo, con ejemplos sintéticos y cambios de objetivo explícitos; restricciones canónicas [2,1,1,1,1,2], margen 2√2, consulta 0.5, holgura 1.5, RBF exp(-2), SVR pérdida 3. 23 expresiones, 14 fichas, panel intuitivo y listas. V01 VERIFICADO: sustitución delimitada a contenido SVM; V02 PENDIENTE DE EVIDENCIA integral (sintaxis JS válida y 14 fichas comprobadas, destinos y IDs no auditados integralmente); V05 VERIFICADO: segunda lectura y registro. U01–U10, V03, V04 y V06 PENDIENTE DE EVIDENCIA: navegador, accesibilidad, renderizado, despliegue y aprobación académica. No homologada. No cambios en laboratorios, CSS ni otras fichas. No avanzar sin autorización.

## 19. Homogeneidad del cierre de fichas
U01: utilizar el componente existente atlas-notes con dos paneles hijos, parámetros y limitaciones, en dos columnas cuando el ancho disponible lo permita y apilado en pantallas estrechas. Verificar estructura y apariencia en ambas vistas. SVM corregida sin alterar texto, fórmulas, CSS ni otras fichas; sintaxis JS válida. Renderizado y despliegue pendientes de evidencia directa. Mantener 30 controles.

## 20. Estándar de ilustraciones conceptuales
Desde esta revisión, la matriz maestra tiene 31 controles (U11 nuevo); las cifras anteriores corresponden a registros históricos. Ilustraciones estáticas de apoyo teórico, no laboratorios ni animaciones. Reutilizar figure.theory-figure, SVG con viewBox, role img, aria-label y figcaption; centrado, máximo 480×240 px, ancho adaptable y proporción conservada. Incorporar junto a la explicación; usar datos del caso o identificar esquema complementario. Verificar geometría, escala, etiquetas, resultados, contraste, tamaño y ambas vistas. Commit 3abd02ea091858c5bdd2113bbf90f37d9f500282: regresión lineal conserva figura reducida; logística sigmoide z=1.4, p=.80218; Bayes posterior 99.34/0.66; KNN radio 1.5, voto 4:1; SVM frontera y margen más transformación radial. Seis figuras, sintaxis JS válida. U11: estructura estática comprobada, renderizado real pendiente de evidencia; no homologación visual. No se modifican laboratorios ni contenido teórico existente.

## 21. Pertinencia pedagógica de ilustraciones
U11 exige representar preferentemente el mecanismo del algoritmo, no solo su resultado. Naive Bayes: sustituida figura de probabilidades posteriores por flujo de características, productos de probabilidades por clase, normalización y decisión. Cálculos 0.09 y 0.0006; posterior spam 0.09/0.0906=99.3377%. Se conservan 31 controles y dimensiones 480×240. Sintaxis JS comprobada; renderizado y despliegue pendientes. Sin cambios en otras fichas ni laboratorios.
