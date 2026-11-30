# Bloque 1 — auditoría inicial

30 noviembre 2026. Fuente SHA 348f624ddca451fa462424ea4329f4d4d5e6d66c. Prueba aislada del código JS con DOM simulado, no navegador. 81 estados, MSE mostrado monotónico, 40 puntos por estado y SVG finito. Contraste independiente con mínimos cuadrados ordinarios.

```json
{
  "samples": [
    {
      "i": 0,
      "m": "Iteración 0 | MSE: 0.28099 | pendiente: 0.000 | intercepto: 0.000 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.28099,
      "finite": true,
      "points": 40
    },
    {
      "i": 1,
      "m": "Iteración 1 | MSE: 0.05088 | pendiente: 0.147 | intercepto: 0.250 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.05088,
      "finite": true,
      "points": 40
    },
    {
      "i": 10,
      "m": "Iteración 10 | MSE: 0.01064 | pendiente: 0.313 | intercepto: 0.353 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.01064,
      "finite": true,
      "points": 40
    },
    {
      "i": 20,
      "m": "Iteración 20 | MSE: 0.00778 | pendiente: 0.388 | intercepto: 0.313 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.00778,
      "finite": true,
      "points": 40
    },
    {
      "i": 40,
      "m": "Iteración 40 | MSE: 0.00519 | pendiente: 0.488 | intercepto: 0.260 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.00519,
      "finite": true,
      "points": 40
    },
    {
      "i": 80,
      "m": "Iteración 80 | MSE: 0.00406 | pendiente: 0.578 | intercepto: 0.212 | Menor MSE indica mejor ajuste de entrenamiento, no de prueba.",
      "mse": 0.00406,
      "finite": true,
      "points": 40
    }
  ],
  "monotonic": true,
  "finite": true,
  "ols": {
    "w": 0.6227082754122162,
    "b": 0.1888560370868566,
    "mse": 0.003924284877269659
  }
}
```

Rúbrica provisional: fidelidad 20/20; mecanismo 20/20; interactividad 11.25/15; evolución 7.5/10; indicadores 10/10; integración matemática 7.5/10; calidad visual 2.5/5; interpretación 5/5; reproducibilidad 5/5. Total 88.75/100. Pendiente navegador real, reproducción/pausa, KaTeX y responsive. No certificado. No se modifica el simulador de referencia en esta etapa.
