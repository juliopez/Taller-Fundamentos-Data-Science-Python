"""Ejecuta la práctica y la extensión opcional en un directorio vacío.

Requiere TensorFlow, NumPy, Pillow y Matplotlib. La primera ejecución descarga
las imágenes públicas fijadas en el cuaderno, los pesos ImageNet y MNIST.
"""
import ast
import hashlib
import json
import os
from pathlib import Path
import tempfile

os.environ.setdefault("TF_NUM_INTRAOP_THREADS", "2")
os.environ.setdefault("TF_NUM_INTEROP_THREADS", "2")
os.environ.setdefault("MPLBACKEND", "Agg")
import matplotlib.pyplot as plt
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
plt.show = lambda: plt.close("all")

def ejecutar(path):
    cuaderno = json.loads((ROOT / path).read_text())
    assert len({c["id"] for c in cuaderno["cells"]}) == len(cuaderno["cells"])
    entorno = {}
    for i, c in enumerate(cuaderno["cells"], 1):
        fuente = "".join(c["source"])
        assert "datos_cnn" not in fuente and "/content/" not in fuente
        if c["cell_type"] == "code":
            assert c["execution_count"] is None and not c["outputs"]
            exec(compile(ast.parse(fuente), f"{path}:{i}", "exec"), entorno)
    return entorno

def verificar():
    anterior = Path.cwd()
    with tempfile.TemporaryDirectory(prefix="taller-m5-verificacion-") as d:
        os.chdir(d)
        try:
            principal = ejecutar("03_Notebooks/05_Sesion_05.ipynb")
            assert len(principal["resultados"]) == 4
            assert principal["puntajes"].shape == (4, 1000)
            assert np.isfinite(principal["puntajes"]).all()
            np.testing.assert_allclose(principal["puntajes"].sum(axis=1), 1, atol=1e-5)
            assert all(len(fila["top3"]) == 3 for fila in principal["resultados"])
            for nombre, _, huella in principal["EJEMPLOS"]:
                assert huella == hashlib.sha256((ROOT / "05_Imagenes" / nombre).read_bytes()).hexdigest()
            assert not list(Path(".").glob("*")), "La práctica no debe exigir archivos manuales."
            print("Práctica principal: cuatro imágenes públicas, top 3 e inferencia sobre 1.000 clases.")
            extra = ejecutar("04_Ejercicios_Practicos/05_Sesion5_Guion_Practica.ipynb")
            assert [len(extra[k]) for k in ("y_train", "y_val", "y_test")] == [5000, 1000, 1000]
            assert set(extra["indices_train"]).isdisjoint(extra["indices_val"])
            for k,n in [("y_train",500),("y_val",100),("y_test",100)]:
                assert set(np.bincount(extra[k])) == {n}
            filas = extra["experimentos"]
            assert len(filas) == 2 and {x["filtros"] for x in filas} == {16, 32}
            assert filas[0]["parametros"] < filas[1]["parametros"]
            for fila in filas:
                assert len(fila["historial"]["val_accuracy"]) == extra["EPOCAS"]
                assert all(np.isfinite(fila["historial"]["val_accuracy"]))
            assert extra["elegido"]["historial"]["val_accuracy"][-1] == max(f["historial"]["val_accuracy"][-1] for f in filas)
            assert 0 <= extra["metricas_prueba"]["accuracy"] <= 1
            assert not list(Path(".").glob("*"))
            print("Extensión: dos CNN entrenadas y comparadas en validación; prueba oficial separada.")
        finally:
            os.chdir(anterior)

if __name__ == "__main__":
    verificar()
