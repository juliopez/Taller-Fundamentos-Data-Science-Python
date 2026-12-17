"""Ejecuta los dos notebooks del módulo 3 y comprueba separación y métricas."""
import ast
import json
import os
from pathlib import Path
import re

os.environ['MPLBACKEND'] = 'Agg'
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.base import clone
from sklearn.metrics import accuracy_score, mean_squared_error

BASE = Path(__file__).resolve().parents[2]
os.chdir(BASE)
plt.show = lambda: plt.close('all')

notebooks = (
    BASE / '03_Notebooks' / '03_Sesion_03.ipynb',
    BASE / '04_Ejercicios_Practicos' / '03_Sesion3_Guion_Practica.ipynb',
)
resultados = []
for archivo in notebooks:
    cuaderno = json.loads(archivo.read_text(encoding='utf-8'))
    for tipo in ('code', 'markdown'):
        entorno = {}
        bloques = 0
        for celda in cuaderno['cells']:
            if celda['cell_type'] != tipo:
                continue
            texto = ''.join(celda['source'])
            if tipo == 'markdown':
                secciones = re.findall(r'```python\s*\n(.*?)\n```', texto, flags=re.S)
                assert texto.count('```python') == len(secciones), 'Bloque Python incompleto'
            else:
                assert not celda['outputs'] and celda['execution_count'] is None
                secciones = [texto]
            for codigo in secciones:
                exec(compile(ast.parse(codigo), archivo.name, 'exec'), entorno)
                bloques += 1
        if not bloques:
            continue
        train, test = (entorno[k] for k in ('X_train', 'X_test'))
        assert len(train) == 160 and len(test) == 40
        assert set(train.index).isdisjoint(test.index)
        assert set(train.columns) == {'Edad', 'Asistencia_%', 'Carrera'}
        assert abs(entorno['yc_train'].mean() - entorno['yc_test'].mean()) < .02
        for nombre in ('regresion', 'clasificador'):
            modelo = entorno[nombre]
            pre = modelo.named_steps['columntransformer']
            escala = pre.named_transformers_['num']
            np.testing.assert_allclose(escala.mean_, train[entorno['numericas']].mean())
            assert int(escala.n_samples_seen_) == len(train)
            assert not np.allclose(escala.mean_, entorno['X'][entorno['numericas']].mean())
            assert set(pre.named_transformers_['cat'].categories_[0]) == set(train['Carrera'])
            nueva = test.iloc[:1].copy()
            nueva.loc[:, 'Carrera'] = 'Categoría ausente del entrenamiento'
            assert np.isfinite(modelo.predict(nueva)).all()
        assert entorno['cm'].sum() == len(test)
        assert np.isclose(entorno['exactitud'], accuracy_score(entorno['yc_test'], entorno['yc_pred']))
        assert np.isclose(entorno['rmse_test'], np.sqrt(mean_squared_error(entorno['y_test'], entorno['y_pred'])))
        # Verifica un caso de la curva: las estadísticas del escalador provienen
        # del entrenamiento del pliegue, no de su validación ni de la prueba.
        from sklearn.tree import DecisionTreeRegressor
        base = entorno['con_preprocesamiento'](DecisionTreeRegressor(max_depth=2, random_state=42))
        estimados = []
        for i, j in entorno['cv'].split(train):
            ajuste = clone(base).fit(train.iloc[i], entorno['y_train'].iloc[i])
            escalador = ajuste.named_steps['columntransformer'].named_transformers_['num']
            assert int(escalador.n_samples_seen_) == len(i)
            np.testing.assert_allclose(escalador.mean_, train.iloc[i][entorno['numericas']].mean())
            estimados.append(entorno['rmse'](entorno['y_train'].iloc[j], ajuste.predict(train.iloc[j])))
        assert np.isclose(np.mean(estimados), entorno['rmse_validacion'][1])
        resultados.append((entorno['rmse_test'], entorno['rmse_referente'], entorno['exactitud']))
        print('OK', archivo.name, tipo, f'{bloques} bloques', resultados[-1])
assert len(resultados) == 3 and all(np.allclose(resultados[0], r) for r in resultados[1:])
