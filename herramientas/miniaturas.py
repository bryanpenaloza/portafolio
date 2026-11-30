"""Crea las miniaturas livianas del portafolio.

Los íconos del escritorio, el Finder, el buscador y las tiras de la Vista previa
usan una copia pequeña de cada foto (img/mini/…), así la página carga rápido.
La foto grande solo se descarga cuando la abres.

Cuándo usarlo: cada vez que agregues o cambies fotos en la carpeta "img".
Cómo: abre una terminal en la carpeta del portafolio y escribe

    python herramientas/miniaturas.py

Necesita Python 3 y Pillow (pip install pillow). Solo rehace las miniaturas
de las fotos nuevas o cambiadas.
"""
import os
import sys

from PIL import Image, ImageOps

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ORIGEN = os.path.join(RAIZ, "img")
DESTINO = os.path.join(ORIGEN, "mini")
LADO = 480  # lado más largo de la miniatura, en píxeles
CALIDAD = 74
SALTAR = {"mini", "iconos"}  # carpetas que no necesitan miniatura


def miniaturas():
    hechas = 0
    total = 0
    for carpeta, subcarpetas, archivos in os.walk(ORIGEN):
        rel = os.path.relpath(carpeta, ORIGEN)
        if rel.split(os.sep)[0] in SALTAR:
            subcarpetas[:] = []
            continue
        for nombre in archivos:
            if not nombre.lower().endswith((".webp", ".jpg", ".jpeg", ".png")):
                continue
            total += 1
            origen = os.path.join(carpeta, nombre)
            destino = os.path.join(DESTINO, rel, os.path.splitext(nombre)[0] + ".webp")
            if os.path.exists(destino) and os.path.getmtime(destino) >= os.path.getmtime(origen):
                continue
            os.makedirs(os.path.dirname(destino), exist_ok=True)
            with Image.open(origen) as im:
                im = ImageOps.exif_transpose(im)
                im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
                im.thumbnail((LADO, LADO), Image.LANCZOS)
                im.save(destino, "WEBP", quality=CALIDAD, method=6)
            hechas += 1
    return hechas, total


if __name__ == "__main__":
    hechas, total = miniaturas()
    print(f"Listo: {hechas} miniaturas nuevas ({total} fotos en total).")
    sys.exit(0)
