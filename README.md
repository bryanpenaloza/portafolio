# Mi portafolio interactivo

Sitio estático (HTML, CSS y JavaScript, sin instalar nada) listo para publicar gratis en **GitHub Pages**.

## Cómo está armado

Todo el sitio es **un escritorio de Mac moderno** en una sola página (`index.html`):

| Elemento | Qué hace |
|---|---|
| Arranque | La primera vez que alguien entra: tu logo se ilumina sobre negro con una barra de progreso y luego **se abre el diafragma de una cámara** (7 hojas de metal que giran) y deja ver la pantalla de bloqueo. Un clic o una tecla salta el logo. |
| Pantalla de bloqueo | Tu fondo de pantalla (el reel) desenfocado y en movimiento, la fecha, la hora en "vidrio" (el brillo se mueve con el mouse), tu foto, tu nombre y *Entrar*. Se entra con un clic, un toque o cualquier tecla. Si se recarga en la misma visita, el Mac "despierta": se ve solo la pantalla de bloqueo. |
| Entrar | Aparece una rueda de carga, el fondo se enfoca, baja la barra de menús, sube el dock con un rebote y los archivos aparecen como una onda que sale desde tu nombre. |
| Fondo | Por defecto tu reel (`videos/reel.mp4`) siempre en bucle y sin sonido, con tema oscuro. También hay fondos de color (Grafito, Medianoche, Aurora, Atardecer, Océano); se cambian con clic derecho, en el Centro de control o en *Visualización*, y se recuerda el último. Están en `FONDOS` dentro de `js/escritorio.js`. |
| Barra de menús | 24 px, como en macOS, con su orden: logo, tu nombre en negrita (Acerca de, Servicios ▸, Ocultar, Mostrar todo, Salir), *Archivo*, *Visualización*, *Proyectos*, *Ir*, *Ventana* (con el submenú *Mover y redimensionar*) y *Ayuda* (con buscador y *Atajos de teclado*). A la derecha: batería, wifi, Spotlight, Centro de control y reloj (cambia justo en el minuto). |
| Centro de control | Fondo de pantalla, brillo de la pantalla, ampliación del dock, Mission Control, ordenar el escritorio y contacto rápido. |
| Buscador | Como Spotlight: lupa de la barra de arriba o Ctrl K (⌘K en Mac). Muestra el mejor resultado y luego los agrupa (secciones, carpetas, proyectos, videos y servicios); flechas y Enter para abrir. |
| Archivos sueltos | Fotos, diseños, videos y el sitio web regados al azar por el escritorio **con el nombre original de su archivo** (por ejemplo `DSC07059.jpg` o `Mesa de trabajo 2.png`), junto a las carpetas azules (una por área) y los documentos *Sobre mí* y *Servicios*. Se pueden arrastrar. |
| Carpetas | Abren el Finder, con el diseño de macOS Tahoe: barra lateral de vidrio flotante, flechas Atrás/Adelante, título con el conteo, un buscador y, bajo cada carpeta, cuántos elementos tiene (en azul, como en el Finder). Las sesiones nuevas se ven foto por foto con su nombre original. |
| Video | Todos los videos sueltos, cada uno con una miniatura sacada del mismo video y su duración (sin nombre). Primero los de marca, luego los de la UTP y al final los de salud. |
| Vista previa | Cada sesión se abre como la app Vista Previa: miniaturas a un lado, el nombre del archivo arriba, la foto grande y flechas (también con las teclas ← →). La siguiente foto se descarga antes para que pasar sea inmediato. |
| Sitios web | Se abren en vivo en una ventana como Safari (con barra de dirección, recargar y *Abrir sitio ↗*). |
| Dock | Efecto vidrio. Finder (Proyectos), Fotos (Selección), Photoshop (Fotografía), Illustrator (Diseño gráfico), DaVinci Resolve (Video), Diseño web, Notas (Sobre mí), Servicios, Mail (Contacto), WhatsApp, Instagram y la Papelera. Crecen al pasar el mouse y muestran un punto si su ventana está abierta. |
| Sobre mí | Título con selección azul, tu foto, tus herramientas con su ícono (`sobreMi.habilidades` en `datos.js`), tus redes (y tu CV si lo pones en `contacto.cv`) y el botón *Escríbeme*. |
| Servicios | "Tabla de servicios" con tarjetas y etiquetas de colores; *Cotizar* abre Contacto con el servicio elegido. |
| Contacto | Un correo nuevo, como en Mail: *Enviar* abre WhatsApp con tu mensaje y el sobre lo envía por correo. |
| Clic derecho | Menú con Abrir, Vista rápida, Obtener información, Ordenar escritorio y Cambiar fondo. |

En celulares y tabletas se ve **el mismo escritorio que en el computador** (como "ver versión de escritorio", con 1024 px de ancho): un toque abre, las ventanas se mueven arrastrando su barra y se puede acercar con dos dedos. Con el teléfono vertical el reel se ve completo para que tu nombre se lea entero; de lado se ve igual que en el computador. En *Servicios* hay una tarjeta *Otro* para pedir lo que no está en la lista: abre el mensaje con un campo para escribir qué necesitan. También se puede abrir una ventana desde la dirección, por ejemplo `index.html#contacto` o `index.html#fotografia`.

## Basado en las guías de Apple

El diseño sigue las [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) de Apple: letra base de 13 px, barra de menús de 24 px, colores del sistema de macOS 26 (azul `#0088FF` en claro y `#0091FF` en oscuro) y colores de texto por niveles, vidrio (Liquid Glass) solo en controles y navegación, esquinas concéntricas, íconos de la barra lateral en el color de acento, un solo botón principal a la derecha de cada barra, puntos suspensivos (…) en las opciones que abren algo más, palomitas y submenús con chevron, y los íconos de app con la misma forma (squircle) ocupando ~82% de su cuadro.

## Animaciones y atajos (como en macOS)

| Qué | Cómo |
|---|---|
| Lupa del dock | Al pasar el mouse por el dock los íconos crecen un poco siguiendo al cursor y empujan a los vecinos. Rebotan solo al abrir algo que no estaba abierto. Con clic derecho en el dock se puede desactivar la ampliación. |
| Carpetas | Al pasar el mouse se entreabren; con doble clic se abren del todo y la ventana sale con zoom desde la carpeta. |
| Abrir y cerrar | Las ventanas crecen desde el ícono que las abrió y vuelven a él al cerrarse. |
| Semáforo | Al pasar el mouse muestra ×, − y las flechas. Amarillo minimiza al dock (la ventana se encoge hasta su miniatura, junto a la papelera; un clic la restaura). Verde rellena la pantalla; si dejas el mouse encima aparece la paleta *Mover y redimensionar*. |
| Mover y acomodar | Arrastra desde la barra de título (o la barra de herramientas). Llévala al borde izquierdo o derecho para media pantalla, a una esquina para un cuarto o arriba para llenar la pantalla; un marco te muestra dónde quedará. |
| Cambiar tamaño | Desde los bordes y las esquinas (el cursor cambia a flecha doble). |
| Teclado | Ctrl+Alt (⌃⌥ en Mac) + ← → ↑ ↓: mitades · F: rellenar · C: centrar · R: tamaño anterior · M: minimizar · Escape: cerrar. |
| Mission Control | F3 (o Ctrl+↑): todas las ventanas a la vista; un clic elige una. |
| Vista rápida | Selecciona una foto del escritorio y pulsa la barra espaciadora. Se abre al instante y cambia a la foto grande apenas se descarga. |
| Ordenar escritorio | Los archivos se deslizan a nuevos lugares al azar, alrededor de tu nombre en el reel y nunca en la franja del dock. La zona de tu nombre está en `FONDOS` (`zonaLibre`) dentro de `js/escritorio.js`. |
| Selección | Arrastra sobre el escritorio vacío para seleccionar varios archivos con un marco. |
| Cursor | Es el de macOS. Si sacudes el mouse, se agranda un momento para encontrarlo. |
| Notificaciones, menús y ayudas | Los avisos aparecen arriba a la derecha y se van solos; los menús muestran atajos, palomitas y submenús, y la opción elegida parpadea; al dejar el mouse sobre un botón aparece su nombre. |

Si el sistema tiene activado *reducir movimiento*, las animaciones se quitan (sin arranque ni diafragma).

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `datos.js` | **Tu contenido**: textos, fotos, videos, proyectos y redes. Es el único que necesitas editar. Al inicio de cada parte se explica qué va ahí. |
| `img/` | Tus fotos (tu foto, portadas y las galerías de cada proyecto en `img/proyectos/`). |
| `img/mini/` | Miniaturas livianas de todas las fotos (unos 15 KB cada una). Las usan los íconos, el Finder, el buscador y las tiras de la Vista previa; la foto grande se descarga solo al abrirla. **No se editan a mano**: se crean con `herramientas/miniaturas.py`. |
| `videos/` | Tus videos `.mp4`. |
| `img/iconos/` | Íconos originales de apps (de Wikimedia Commons) y los de los documentos *Sobre mí* y *Servicios*. |
| `index.html`, `estilos.css` | La página y su estilo. Los colores están al inicio de `estilos.css`, que tiene un índice de sus partes. |
| `js/` | El escritorio, por partes: `base.js` (utilidades y avisos), `iconos.js` (dibujos de íconos), `ventanas.js` (abrir, mover, minimizar, acomodar, Mission Control y vista rápida), `finder.js` (íconos de archivos y Finder), `apps.js` (lo que se ve dentro de cada ventana), `escritorio.js` (archivos sueltos y fondo de pantalla), `dock.js`, `menus.js` (barra de menús, clic derecho, Spotlight y Centro de control), `detalles.js` (tooltips, atajos, reloj), `sesion.js` (arranque y pantalla de bloqueo) e `inicio.js` (lo pone todo en marcha). |
| `herramientas/miniaturas.py` | Crea las miniaturas de las fotos nuevas. |

## Agregar fotos

1. Guarda las fotos en `img/proyectos/<carpeta>/` como `001.webp`, `002.webp`… (WebP de 1600 px como máximo).
2. Agrega o actualiza su proyecto en `datos.js` (con `archivos: [...]` si quieres que se vean con su nombre original).
3. Crea sus miniaturas: abre una terminal en la carpeta del portafolio y escribe

   ```bash
   python herramientas/miniaturas.py
   ```

   (Necesita Python y Pillow: `pip install pillow`.) Si olvidas este paso, el sitio igual funciona: usa la foto grande mientras tanto.

## Proyectos con varios videos

Un proyecto de video puede tener una lista de videos. Se abre como la Vista previa: portadas a un lado (con la duración) y el video grande; al terminar uno sigue el siguiente.

```js
videos: [
  { titulo: "Alineadores", archivo: "Alineadores.mov", video: "videos/reels-salud/06.mp4", poster: "img/proyectos/reels-salud/006.webp", dur: 43 },
],
```

Con `escritorio: false` un proyecto no aparece suelto en el escritorio (sigue en el Finder y en el buscador). Un sitio web se agrega con `sitio: "https://…"` y una captura como `portada`.

## Fotos y videos: recomendaciones

- **Tu foto (pantalla de bloqueo y Sobre mí)**: vertical, de unos 1200 px de alto.
- **Imágenes**: WebP o JPG de 1600 px como máximo, para que cargue rápido.
- **Videos**: MP4 (H.264), cortos y de menos de 25 MB. GitHub no acepta archivos de más de 100 MB.
- **Videos largos**: súbelos a YouTube o Vimeo y pega el enlace en `datos.js`. El sitio lo convierte en reproductor.

## Verlo en tu computador

Abre `index.html` con doble clic. Si un video no carga así, abre una terminal en esta carpeta y ejecuta:

```bash
python -m http.server 8080
```

Luego entra a <http://localhost:8080>.

## Publicarlo en GitHub Pages (una sola vez)

1. Crea una cuenta en <https://github.com> si aún no tienes.
2. Crea un repositorio **público** llamado exactamente `TU-USUARIO.github.io`.
3. Sube los archivos de esta carpeta (lo que hay dentro, no la carpeta en sí):
   - **Sin instalar nada:** en el repositorio, *Add file → Upload files* y arrastra todo.
   - **Con Git:**
     ```bash
     git init
     git add .
     git commit -m "Primera versión del portafolio"
     git branch -M main
     git remote add origin https://github.com/TU-USUARIO/TU-USUARIO.github.io.git
     git push -u origin main
     ```
4. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)` y guarda.
5. En 1 o 2 minutos el sitio queda en `https://TU-USUARIO.github.io`, con HTTPS.

Para actualizarlo, edita `datos.js` (o sube fotos nuevas con sus miniaturas) y súbelo de nuevo. El sitio se actualiza solo.

## Dominio propio (opcional, lo único que se paga)

1. En **Settings → Pages → Custom domain**, escribe tu dominio y guarda.
2. En el panel DNS de donde compraste el dominio, crea:

   | Tipo | Nombre | Valor |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | TU-USUARIO.github.io |

3. Cuando el DNS propague, activa **Enforce HTTPS**.
4. Compruébalo con `nslookup tunombre.com`: debe responder con las cuatro IP de arriba.
