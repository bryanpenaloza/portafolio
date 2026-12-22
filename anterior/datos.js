// =====================================================================
//  DATOS DEL PORTAFOLIO
//  Aquí va todo tu contenido. Es el único archivo que necesitas editar.
//
//  - Fotos: guárdalas en la carpeta "img" y escribe la ruta, p. ej. "img/yo.webp".
//    Después de agregar fotos, crea sus miniaturas con:  python herramientas/miniaturas.py
//  - Videos: guárdalos en "videos" (p. ej. "videos/reel.mp4") o pega un enlace
//    de YouTube, Vimeo o de un reproductor de Adobe.
//  - Si dejas una ruta vacía "", se muestra un fondo de color en su lugar.
//  - En los textos, lo que escribas entre *asteriscos* sale en cursiva y de color.
// =====================================================================

const DATOS = {
  nombre: "Bryan Peñaloza",
  rol: "Artista visual · Fotografía · Diseño · Edición",
  fondoCelular: "img/fondo-celular.webp", // fondo de pantalla en el celular (bloqueo e inicio)

  // ---------- Tu foto (pantalla de bloqueo, "Sobre mí" y "Acerca de") ----------
  hero: {
    etiqueta: "Artista visual · Colombia", // lo que va después del "·" sale como "Desde" en "Acerca de"
    foto: "img/perfil-1.webp",
  },

  // ---------- Sobre mí (documento del escritorio) ----------
  sobreMi: {
    frase: "Me interesa la creación audiovisual, la fotografía, el diseño y la edición como medios para *contar historias con intención*,",
    continuacion: "para amplificar voces y proponer otras formas de ver y habitar el mundo.",
    parrafos: [
      "Mi trabajo está atravesado por temas como la diversidad de género, la representación de las comunidades negras, las luchas feministas y la construcción de nuevas narrativas desde los márgenes.",
      "No me encasillo en un solo estilo; me adapto a cada proyecto según lo que exige. A veces apuesto por lo minimalista, otras por lo crudo o lo experimental, pero siempre con un hilo conductor: crear desde el sentido, desde lo humano y desde lo político.",
      "Este portafolio es más que una vitrina: es una bitácora de mi proceso, de lo que he aprendido y de lo que sigo explorando. Para mí, crear es una forma de pensar, de resistir y de construir nuevas posibilidades.",
    ],
    nota: "Gracias por tomarte el tiempo de mirar mi trabajo.",
    // Herramientas que manejas (se muestran con su ícono en "Sobre mí")
    habilidades: ["Photoshop", "Illustrator", "InDesign", "Premiere Pro", "Audition", "DaVinci Resolve", "CapCut", "Canva"],
  },

  // ---------- Selección: tus fotos favoritas ----------
  // Salen sueltas en el escritorio y en las diapositivas de "Selección" (el ícono de Fotos del dock).
  // "titulo" debe ser el de la sesión de la foto, para que al abrirla se vea la sesión completa.
  seleccion: {
    fotos: [
      { imagen: "img/proyectos/moda/035.webp", titulo: "Look verde menta", tipo: "Moda" },
      { imagen: "img/proyectos/fotoestudio/008.webp", titulo: "Dúo trenzas rojas", tipo: "Estudio" },
      { imagen: "img/proyectos/fotoretrato/005.webp", titulo: "Fuego y pintura facial", tipo: "Retrato" },
      { imagen: "img/proyectos/pasarela/028.webp", titulo: "Pasarela de noche", tipo: "Pasarela" },
      { imagen: "img/proyectos/fotoestudio/015.webp", titulo: "Siluetas en fondo blanco", tipo: "Estudio" },
      { imagen: "img/proyectos/fotoretrato/063.webp", titulo: "Vestido naranja", tipo: "Retrato" },
      { imagen: "img/proyectos/eventos/060.webp", titulo: "Noche violeta", tipo: "Eventos" },
      { imagen: "img/proyectos/fotoretrato/099.webp", titulo: "Performance urbano", tipo: "Retrato" },
      { imagen: "img/proyectos/fotofija/075.webp", titulo: "Rodaje en blanco y negro", tipo: "Foto fija" },
      { imagen: "img/proyectos/eventos/140.webp", titulo: "Fiesta en rojo", tipo: "Eventos" },
      { imagen: "img/proyectos/fotoretrato/149.webp", titulo: "Maquillaje blanco", tipo: "Retrato" },
      { imagen: "img/proyectos/fotoestudio/033.webp", titulo: "Retrato en negro", tipo: "Estudio" },
    ],
  },

  // ---------- Proyectos: las carpetas del escritorio y del Finder ----------
  proyectos: {
    // Las carpetas, en este orden. Dentro de cada una, los proyectos se agrupan por "tipo"
    // (si agregas un proyecto con tipo "Producto", aparece la carpeta "Producto").
    categorias: ["Fotografía", "Video", "Diseño gráfico", "Diseño web"],
    // Cada proyecto es un bloque { … }:
    //   titulo, categoria, tipo, anio, descripcion, portada (la foto de su ícono)
    //   galeria: { carpeta, desde, hasta } → img/proyectos/<carpeta>/001.webp, 002.webp…
    //            { carpeta, cantidad } → todas las fotos de la carpeta
    //   archivos: [ … ] → nombre original de cada foto; así se ven sueltas con su nombre
    //   videos: [ { titulo, archivo, video, poster, dur } ] → varios videos (dur en segundos)
    //   video: "enlace" → un solo video (YouTube, Vimeo o Adobe)
    //   sitio: "https://…" → un sitio web, que se abre en vivo como en Safari
    //   escritorio: false → no sale suelto en el escritorio (sí en el Finder y el buscador)
    //   salud: true → en la carpeta Video va al final, con los reels de salud
    lista: [
      // ---------- Material nuevo (carpeta "videos" del escritorio) ----------
      {
        titulo: "Equipo Moya Ortodoncia",
        categoria: "Fotografía",
        tipo: "Corporativo",
        anio: "2026",
        descripcion: "Retratos corporativos del equipo de Moya Ortodoncia en su clínica.",
        portada: "img/proyectos/moya-equipo/001.webp",
        galeria: { carpeta: "img/proyectos/moya-equipo", cantidad: 14 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["DSC07059.jpg", "DSC07064.jpg", "DSC07070.jpg", "DSC07109.jpg", "DSC07138.jpg", "DSC07180.jpg", "DSC07189.jpg", "DSC07198.jpg", "DSC07201.jpg", "DSC07202.jpg", "DSC07208.jpg", "DSC07209.jpg", "DSC07242.jpg", "DSC07246.jpg"],
      },
      {
        titulo: "Aftersun",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2026",
        descripcion: "Editorial «Aftersun» con The Salomé Castro: luz de atardecer y textura de película.",
        portada: "img/proyectos/aftersun/001.webp",
        galeria: { carpeta: "img/proyectos/aftersun", cantidad: 10 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["Mesa de trabajo 1.png", "Mesa de trabajo 2.png", "Mesa de trabajo 3.png", "Mesa de trabajo 4.png", "Mesa de trabajo 5.png", "Mesa de trabajo 6.png", "Mesa de trabajo 7.png", "Mesa de trabajo 8.png", "DSC06303.ARW-Recuperado.png", "DSC06364.ARW (1).png"],
      },
      {
        titulo: "Editorial en rojo",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2026",
        descripcion: "Editorial de moda en la calle: vestido rojo, ciudad y movimiento.",
        portada: "img/proyectos/editorial-rojo/001.webp",
        galeria: { carpeta: "img/proyectos/editorial-rojo", cantidad: 10 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["Mesa de trabajo 3.png", "Mesa de trabajo 4.png", "Mesa de trabajo 5.png", "Mesa de trabajo 6.png", "Mesa de trabajo 7.png", "Mesa de trabajo 8.png", "Mesa de trabajo 9.png", "Mesa de trabajo 10.png", "Mesa de trabajo 11.png", "Mesa de trabajo 21.png"],
      },
      {
        titulo: "Editorial en la ciudad",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2026",
        descripcion: "Editorial urbano presentado como revista: puente, calle y transporte.",
        portada: "img/proyectos/editorial-ciudad/001.webp",
        galeria: { carpeta: "img/proyectos/editorial-ciudad", cantidad: 6 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["Mesa de trabajo 1.png", "Mesa de trabajo 2.png", "Mesa de trabajo 3.png", "Mesa de trabajo 4.png", "Mesa de trabajo 5.png", "Mesa de trabajo 6.png"],
      },
      {
        titulo: "Maternidad",
        categoria: "Fotografía",
        tipo: "Maternidad",
        anio: "2026",
        descripcion: "Sesión de maternidad en estudio: la pareja, la espera y los detalles.",
        portada: "img/proyectos/maternidad/001.webp",
        galeria: { carpeta: "img/proyectos/maternidad", cantidad: 20 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "DSC09588-2.png", "DSC09597-Edit.png", "DSC09650-2.png", "DSC09681-Edit.png", "DSC09700-Edit.png", "DSC09709.png", "DSC09710.png", "DSC09711-Edit.png", "DSC09769-2.png", "DSC09796-Edit.png"],
      },
      {
        titulo: "XV años",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2026",
        descripcion: "Cobertura de una fiesta de quince años: la quinceañera, su familia y sus invitados.",
        portada: "img/proyectos/quince/001.webp",
        galeria: { carpeta: "img/proyectos/quince", cantidad: 35 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["IMG_1947.jpg", "IMG_1950.jpg", "IMG_1957.jpg", "IMG_1958.jpg", "IMG_1965.jpg", "IMG_1966.jpg", "IMG_1976.jpg", "IMG_1981.jpg", "IMG_1985.jpg", "IMG_1987.jpg", "IMG_1994.jpg", "IMG_2000.jpg", "IMG_2012.jpg", "IMG_2017.jpg", "IMG_2039.jpg", "IMG_2053.jpg", "IMG_2059.jpg", "IMG_2067.jpg", "IMG_2143.jpg", "IMG_2151.jpg", "IMG_2154.jpg", "IMG_2168.jpg", "IMG_2250.jpg", "IMG_2251.jpg", "IMG_2252.jpg", "IMG_2261.jpg", "IMG_2262.jpg", "IMG_2264.jpg", "IMG_2278.jpg", "IMG_2292.jpg", "IMG_2317.jpg", "IMG_2318.jpg", "IMG_2330.jpg", "IMG_2344.jpg", "IMG_2390.jpg"],
      },
      {
        titulo: "Kilombo",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2026",
        descripcion: "Cobertura del evento Kilombo: pasarela y escena en el teatro.",
        portada: "img/proyectos/kilombo/001.webp",
        galeria: { carpeta: "img/proyectos/kilombo", cantidad: 15 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["IMG_2954.jpg", "IMG_3012.jpg", "IMG_3026.jpg", "IMG_3043.jpg", "IMG_3162.jpg", "IMG_3207.jpg", "IMG_3232.jpg", "IMG_3234.jpg", "IMG_3242.jpg", "IMG_3251.jpg", "IMG_3330.jpg", "IMG_3338.jpg", "IMG_3340.jpg", "IMG_3355.jpg", "IMG_3374.jpg"],
      },
      {
        titulo: "Sesión de cumpleaños",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2026",
        descripcion: "Sesión de cumpleaños en estudio con globos y dorados.",
        portada: "img/proyectos/cumpleanos/001.webp",
        galeria: { carpeta: "img/proyectos/cumpleanos", cantidad: 3 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["1-10.png", "2-10.png", "3-10.png"],
      },
      {
        titulo: "Retratos de autor",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2026",
        descripcion: "Retratos de autor: estudio, color y un autorretrato.",
        portada: "img/proyectos/retratos-estudio/001.webp",
        galeria: { carpeta: "img/proyectos/retratos-estudio", cantidad: 4 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["_DSC0223 (2).jpg", "Picsart_25-10-27_22-15-42-323.jpg", "Mesa de trabajo 1-2.png", "autoretrato.jpg"],
      },
      {
        titulo: "Moya Ortodoncia · Redes",
        categoria: "Diseño gráfico",
        tipo: "Redes sociales",
        anio: "2026",
        descripcion: "Piezas para redes sociales de Moya Ortodoncia: historias, publicaciones y avisos.",
        portada: "img/proyectos/moya-redes/001.webp",
        galeria: { carpeta: "img/proyectos/moya-redes", cantidad: 17 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["portada.png", "Mesa de trabajo 21.png", "Mesa de trabajo 12.png", "0004-1-20 — Moya Ortodoncia — Octubre 2026 — Historia POST — Cada sonrisa tiene una historia.png", "10-11 Intervención Conmigo.png", "0001-3-02 Seguimos juntos Confirma sede, fecha y hora.png", "0001-3-04  Seguimos juntos  Tus preguntas antes de la valoración.png", "0004-1-04.png", "H1. Nuestra familia está bien.png", "H03 — Mientras te orientamos.png", "E01 - Información importante para nuestros pacientes (1).png", "E02  Seguimos juntos (1).png", "Mesa de trabajo 1 (5).png", "Mesa de trabajo 2 (3).png", "Mesa de trabajo 3 (3).png", "Mesa de trabajo 4 (3).png", "Mesa de trabajo 5 (3).png"],
      },
      {
        titulo: "Portadas de reels",
        categoria: "Diseño gráfico",
        tipo: "Redes sociales",
        anio: "2026",
        descripcion: "Portadas para reels y casos de pacientes.",
        portada: "img/proyectos/portadas-casos/001.webp",
        galeria: ["img/proyectos/portadas-casos/001.webp", "img/proyectos/portadas-casos/003.webp", "img/proyectos/portadas-casos/004.webp", "img/proyectos/portadas-casos/005.webp", "img/proyectos/portadas-casos/006.webp", "img/proyectos/portadas-casos/007.webp", "img/proyectos/portadas-casos/008.webp", "img/proyectos/portadas-casos/009.webp", "img/proyectos/portadas-casos/010.webp", "img/proyectos/portadas-casos/011.webp", "img/proyectos/portadas-casos/012.webp", "img/proyectos/portadas-casos/013.webp"],
        // Nombre original de cada archivo, en el mismo orden
        archivos: ["1-11 Jhair Portada.jpg", "4_11 - Portada Juan Jose Cadavid.png", "5_11 -  Portada Cara Torcida.png", "PORTADA 8-11 German Diciembre Testimonio asimetría .png", "Portada9-11 German Diciembre Presentación German .png", "portada 6-11 Caso Villa Olímpica.png", "portada AYD.png", "Mesa de trabajo 1 (4).png", "portada sara.png", "portada.png", "Errores Pacientes Postoperatorios.png", "portada (1).png"],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "Mauricio Franco · Redes",
        categoria: "Diseño gráfico",
        tipo: "Redes sociales",
        anio: "2026",
        descripcion: "Publicaciones para el Dr. Mauricio Franco (implantes y rehabilitación oral).",
        portada: "img/proyectos/mauricio-franco/001.webp",
        galeria: { carpeta: "img/proyectos/mauricio-franco", cantidad: 8 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["1.png", "P3.png", "P4.png", "P5.png", "P6.png", "P7.png", "PORTADA 5-8.png", "Portada v3-8.png"],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "UTP · Campañas",
        categoria: "Diseño gráfico",
        tipo: "Redes sociales",
        anio: "2026",
        descripcion: "Piezas para campañas de la Universidad Tecnológica de Pereira: donaciones, brigada de salud y eventos.",
        portada: "img/proyectos/utp/001.webp",
        galeria: { carpeta: "img/proyectos/utp", cantidad: 7 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["Donaciones - Portada vertical.png", "Donaciones - Portada horizontal.png", "PORTADA.png", "HORIZONTAL.png", "Sin título-1 - copia.png", "portada (1).png", "mai.png"],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "Eleganza · Redes",
        categoria: "Diseño gráfico",
        tipo: "Redes sociales",
        anio: "2026",
        descripcion: "Publicaciones para Eleganza, academia de belleza.",
        portada: "img/proyectos/eleganza/001.webp",
        galeria: { carpeta: "img/proyectos/eleganza", cantidad: 3 },
        // Nombre original de cada archivo, en el mismo orden (001, 002…)
        archivos: ["Mesa de trabajo 1.png", "Mesa de trabajo 2.png", "P1.png"],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "Reels de salud dental",
        categoria: "Video",
        tipo: "Reels",
        anio: "2026",
        descripcion: "Reels para clínicas y especialistas en salud dental: guion, grabación y edición.",
        portada: "img/proyectos/reels-salud/001.webp",
        // Varios videos: cada uno con su título, archivo y portada
        videos: [
          { titulo: "¿Qué pasa si no reemplazas un diente?", archivo: "Que pasa si no remplazas un diente .mov", video: "videos/reels-salud-01.mp4", poster: "img/proyectos/reels-salud/001.webp", dur: 77 },
          { titulo: "¿Brackets o alineadores?", archivo: "BRAKETS O ALINEADORES.mov", video: "videos/reels-salud-02.mp4", poster: "img/proyectos/reels-salud/002.webp", dur: 16 },
          { titulo: "Verdades de la ortodoncia", archivo: "VERDADES DE LA ORTODONCIA.mov", video: "videos/reels-salud-03.mp4", poster: "img/proyectos/reels-salud/003.webp", dur: 19 },
          { titulo: "¿Qué hace diferente un tratamiento premium?", archivo: "¿Qué hace diferente un tratamiento premium.mov", video: "videos/reels-salud-04.mp4", poster: "img/proyectos/reels-salud/004.webp", dur: 24 },
          { titulo: "Familias que confían su sonrisa a Moya", archivo: "Familias que confían su sonrisa a Moya.mov", video: "videos/reels-salud-05.mp4", poster: "img/proyectos/reels-salud/005.webp", dur: 61 },
          { titulo: "Alineadores", archivo: "Alineadores.mov", video: "videos/reels-salud-06.mp4", poster: "img/proyectos/reels-salud/006.webp", dur: 43 },
          { titulo: "Higiene de alineadores", archivo: "Reel 2. Higiene Alineadores.mov", video: "videos/reels-salud-07.mp4", poster: "img/proyectos/reels-salud/007.webp", dur: 19 },
          { titulo: "Preguntas al terminar los brackets", archivo: "PREGUNTAS AL TERMINAR BRACKETS.mov", video: "videos/reels-salud-08.mp4", poster: "img/proyectos/reels-salud/008.webp", dur: 39 },
          { titulo: "¿Cada cuánto debes cambiar tu cepillo?", archivo: "cada cuanto debes cambiar tu cepillo.mov", video: "videos/reels-salud-09.mp4", poster: "img/proyectos/reels-salud/009.webp", dur: 49 },
          { titulo: "Resinas infiltrativas", archivo: "2-8 Resinas Infiltrativas.mov", video: "videos/reels-salud-10.mp4", poster: "img/proyectos/reels-salud/010.webp", dur: 34 },
          { titulo: "Cementado de incrustación", archivo: "9-20 Cementado de incrustación.mov", video: "videos/reels-salud-11.mp4", poster: "img/proyectos/reels-salud/011.webp", dur: 70 },
          { titulo: "Prótesis híbrida", archivo: "PRÓTESIS HÍBRIDA.mov", video: "videos/reels-salud-12.mp4", poster: "img/proyectos/reels-salud/012.webp", dur: 42 },
          { titulo: "Error estético", archivo: "Virales 2.Reel 3.ERROR ESTÉTICO.mov", video: "videos/reels-salud-13.mp4", poster: "img/proyectos/reels-salud/013.webp", dur: 20 },
          { titulo: "Perfil psicológico", archivo: "perfil psicologico 4-4.mov", video: "videos/reels-salud-14.mp4", poster: "img/proyectos/reels-salud/014.webp", dur: 19 },
          { titulo: "Perfil psicológico II", archivo: "4-4 psicologico.mov", video: "videos/reels-salud-15.mp4", poster: "img/proyectos/reels-salud/015.webp", dur: 17 },
          { titulo: "Vanessa te detiene", archivo: "vannesa te detiene 4-8.mov", video: "videos/reels-salud-16.mp4", poster: "img/proyectos/reels-salud/016.webp", dur: 19 },
          { titulo: "Historia 1", archivo: "historia 1.mov", video: "videos/reels-salud-17.mp4", poster: "img/proyectos/reels-salud/017.webp", dur: 11 },
          { titulo: "Cuando se pierde un diente", archivo: "P2.mov", video: "videos/reels-salud-18.mp4", poster: "img/proyectos/reels-salud/018.webp", dur: 10 },
          { titulo: "Fórmula", archivo: "Formula 1-7.mov", video: "videos/reels-salud-19.mp4", poster: "img/proyectos/reels-salud/019.webp", dur: 21 },
          { titulo: "Meeting", archivo: "meeting 3.mov", video: "videos/reels-salud-20.mp4", poster: "img/proyectos/reels-salud/020.webp", dur: 80 },
          { titulo: "Morpheus8", archivo: "Morpheus8 A 2.mov", video: "videos/reels-salud-21.mp4", poster: "img/proyectos/reels-salud/021.webp", dur: 69 },
          { titulo: "Te regalo el Morpheus", archivo: "te regalo el Morpheus.mov", video: "videos/reels-salud-22.mp4", poster: "img/proyectos/reels-salud/022.webp", dur: 9 },
          { titulo: "Te regalo Bótox", archivo: "te regalo Botox.mov", video: "videos/reels-salud-23.mp4", poster: "img/proyectos/reels-salud/023.webp", dur: 10 },
          { titulo: "Caso de Germán", archivo: "14-16 german .mov", video: "videos/reels-salud-24.mp4", poster: "img/proyectos/reels-salud/024.webp", dur: 57 },
          { titulo: "Reel 11-16", archivo: "11-16.mov", video: "videos/reels-salud-25.mp4", poster: "img/proyectos/reels-salud/025.webp", dur: 91 },
          { titulo: "Reel 2-8", archivo: "2-8.mov", video: "videos/reels-salud-26.mp4", poster: "img/proyectos/reels-salud/026.webp", dur: 26 },
          { titulo: "Reel 3-16", archivo: "3-16.mov", video: "videos/reels-salud-27.mp4", poster: "img/proyectos/reels-salud/027.webp", dur: 76 },
          { titulo: "Reel 3-5", archivo: "3-5.mov", video: "videos/reels-salud-28.mp4", poster: "img/proyectos/reels-salud/028.webp", dur: 24 },
          { titulo: "Reel 5-8", archivo: "5-8.mov", video: "videos/reels-salud-29.mp4", poster: "img/proyectos/reels-salud/029.webp", dur: 60 },
          { titulo: "Reel 7-16", archivo: "7-16.mov", video: "videos/reels-salud-30.mp4", poster: "img/proyectos/reels-salud/030.webp", dur: 90 },
          { titulo: "Reel 8-16", archivo: "8-16.mov", video: "videos/reels-salud-31.mp4", poster: "img/proyectos/reels-salud/031.webp", dur: 108 },
          { titulo: "Reel 9-16", archivo: "9-16.mov", video: "videos/reels-salud-32.mp4", poster: "img/proyectos/reels-salud/032.webp", dur: 75 },
        ],
      },
      {
        titulo: "Campañas UTP · Videos",
        categoria: "Video",
        tipo: "Campañas",
        anio: "2026",
        descripcion: "Videos para campañas de la UTP.",
        portada: "img/proyectos/videos-utp/001.webp",
        // Varios videos: cada uno con su título, archivo y portada
        videos: [
          { titulo: "Regala una sonrisa (Navidad)", archivo: "Donaciones Navidad.mp4", video: "videos/videos-utp-01.mp4", poster: "img/proyectos/videos-utp/001.webp", dur: 32 },
          { titulo: "Gracias", archivo: "Gracias.mov", video: "videos/videos-utp-02.mp4", poster: "img/proyectos/videos-utp/002.webp", dur: 74 },
          { titulo: "Brigada de salud", archivo: "VIDEO.mp4", video: "videos/videos-utp-03.mp4", poster: "img/proyectos/videos-utp/003.webp", dur: 34 },
          { titulo: "Fortalecer", archivo: "video (1).mp4", video: "videos/videos-utp-04.mp4", poster: "img/proyectos/videos-utp/004.webp", dur: 64 },
        ],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "Videos de marca",
        categoria: "Video",
        tipo: "Piezas audiovisuales",
        anio: "2026",
        descripcion: "Videos para marcas: Eleganza, Saint & Co, MADBOX y editoriales.",
        portada: "img/proyectos/videos-marca/001.webp",
        // Varios videos: cada uno con su título, archivo y portada
        videos: [
          { titulo: "Eleganza · Tu futuro empieza aquí", archivo: "01.mp4", video: "videos/videos-marca-01.mp4", poster: "img/proyectos/videos-marca/001.webp", dur: 37 },
          { titulo: "Saint & Co · Todos los integrantes", archivo: "Video todos los integrantes.mov", video: "videos/videos-marca-02.mp4", poster: "img/proyectos/videos-marca/002.webp", dur: 74 },
          { titulo: "Saint & Co Legal · Presentación de servicios", archivo: "Presentación de servicios de Saint co Legal.mov", video: "videos/videos-marca-03.mp4", poster: "img/proyectos/videos-marca/003.webp", dur: 55 },
          { titulo: "MADBOX", archivo: "MADBOX.mov", video: "videos/videos-marca-04.mp4", poster: "img/proyectos/videos-marca/004.webp", dur: 65 },
          { titulo: "Editorial en la ciudad", archivo: "stmp4.mp4", video: "videos/videos-marca-05.mp4", poster: "img/proyectos/videos-marca/005.webp", dur: 5 },
        ],
        escritorio: false, // no aparece suelto en el escritorio (sí en el Finder y en el buscador)
      },
      {
        titulo: "Look azul y blanco I",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/001.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 1, hasta: 23 },
      },
      {
        titulo: "Look verde menta",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/024.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 24, hasta: 45 },
      },
      {
        titulo: "Look crudo y verde",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/046.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 46, hasta: 56 },
      },
      {
        titulo: "Look azul y blanco II",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/057.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 57, hasta: 65 },
      },
      {
        titulo: "Look azul y blanco III",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/066.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 66, hasta: 75 },
      },
      {
        titulo: "Grupales de la colección",
        categoria: "Fotografía",
        tipo: "Moda",
        anio: "2025",
        descripcion: "Colección de moda: dirección, luz y edición para contar una historia en cada prenda.",
        portada: "img/proyectos/moda/076.webp",
        galeria: { carpeta: "img/proyectos/moda", desde: 76, hasta: 94 },
      },
      {
        titulo: "Pasarela de día",
        categoria: "Fotografía",
        tipo: "Pasarela",
        anio: "2025",
        descripcion: "Cobertura fotográfica de pasarela.",
        portada: "img/proyectos/pasarela/001.webp",
        galeria: { carpeta: "img/proyectos/pasarela", desde: 1, hasta: 21 },
      },
      {
        titulo: "Pasarela de noche",
        categoria: "Fotografía",
        tipo: "Pasarela",
        anio: "2025",
        descripcion: "Cobertura fotográfica de pasarela.",
        portada: "img/proyectos/pasarela/022.webp",
        galeria: { carpeta: "img/proyectos/pasarela", desde: 22, hasta: 32 },
      },
      {
        titulo: "Velo y luz de color",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/001.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 1, hasta: 3 },
      },
      {
        titulo: "Dúo trenzas rojas",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/004.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 4, hasta: 12 },
      },
      {
        titulo: "Siluetas en fondo blanco",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/013.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 13, hasta: 17 },
      },
      {
        titulo: "Luz baja en fondo negro",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/018.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 18, hasta: 25 },
      },
      {
        titulo: "Conceptual de fantasía",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/026.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 26, hasta: 29 },
      },
      {
        titulo: "Retrato en negro",
        categoria: "Fotografía",
        tipo: "Estudio",
        anio: "2025",
        descripcion: "Proyecto colectivo de estudio. Asistencia de luz, modelaje y edición: @bryan_app1. Dirección y fotografía: @diegoaristizabal.co. Dirección de arte: @interestelar.l.",
        portada: "img/proyectos/fotoestudio/030.webp",
        galeria: { carpeta: "img/proyectos/fotoestudio", desde: 30, hasta: 40 },
      },
      {
        titulo: "Preparación y maquillaje",
        categoria: "Fotografía",
        tipo: "Foto fija",
        anio: "2025",
        descripcion: "Foto fija por @bryan_app1 para la marca @leib_sd. Dirección: @diegoaristizabal.co. Dirección de arte: @macondopink.",
        portada: "img/proyectos/fotofija/001.webp",
        galeria: { carpeta: "img/proyectos/fotofija", desde: 1, hasta: 19 },
      },
      {
        titulo: "Set en blanco y negro",
        categoria: "Fotografía",
        tipo: "Foto fija",
        anio: "2025",
        descripcion: "Foto fija por @bryan_app1 para la marca @leib_sd. Dirección: @diegoaristizabal.co. Dirección de arte: @macondopink.",
        portada: "img/proyectos/fotofija/020.webp",
        galeria: { carpeta: "img/proyectos/fotofija", desde: 20, hasta: 27 },
      },
      {
        titulo: "Rodaje en estudio",
        categoria: "Fotografía",
        tipo: "Foto fija",
        anio: "2025",
        descripcion: "Foto fija por @bryan_app1 para la marca @leib_sd. Dirección: @diegoaristizabal.co. Dirección de arte: @macondopink.",
        portada: "img/proyectos/fotofija/028.webp",
        galeria: { carpeta: "img/proyectos/fotofija", desde: 28, hasta: 61 },
      },
      {
        titulo: "Rodaje en blanco y negro",
        categoria: "Fotografía",
        tipo: "Foto fija",
        anio: "2025",
        descripcion: "Foto fija por @bryan_app1 para la marca @leib_sd. Dirección: @diegoaristizabal.co. Dirección de arte: @macondopink.",
        portada: "img/proyectos/fotofija/062.webp",
        galeria: { carpeta: "img/proyectos/fotofija", desde: 62, hasta: 92 },
      },
      {
        titulo: "Locación y exteriores",
        categoria: "Fotografía",
        tipo: "Foto fija",
        anio: "2025",
        descripcion: "Foto fija por @bryan_app1 para la marca @leib_sd. Dirección: @diegoaristizabal.co. Dirección de arte: @macondopink.",
        portada: "img/proyectos/fotofija/093.webp",
        galeria: { carpeta: "img/proyectos/fotofija", desde: 93, hasta: 104 },
      },
      {
        titulo: "Fuego y pintura facial",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/001.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 1, hasta: 10 },
      },
      {
        titulo: "Noche urbana",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/011.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 11, hasta: 18 },
      },
      {
        titulo: "Maquillaje artístico",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/019.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 19, hasta: 27 },
      },
      {
        titulo: "Streetwear con gafas",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/028.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 28, hasta: 45 },
      },
      {
        titulo: "Trenzas rojas",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/046.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 46, hasta: 59 },
      },
      {
        titulo: "Vestido naranja",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/060.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 60, hasta: 68 },
      },
      {
        titulo: "Afro rojo",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/069.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 69, hasta: 73 },
      },
      {
        titulo: "Pintura corporal en interior",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/074.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 74, hasta: 82 },
      },
      {
        titulo: "Performance urbano",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/083.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 83, hasta: 121 },
      },
      {
        titulo: "Camisa blanca",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/122.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 122, hasta: 141 },
      },
      {
        titulo: "Rojo y cuadros",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/142.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 142, hasta: 146 },
      },
      {
        titulo: "Maquillaje blanco",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/147.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 147, hasta: 152 },
      },
      {
        titulo: "Precaución",
        categoria: "Fotografía",
        tipo: "Retrato",
        anio: "2025",
        descripcion: "Sesión de retrato.",
        portada: "img/proyectos/fotoretrato/153.webp",
        galeria: { carpeta: "img/proyectos/fotoretrato", desde: 153, hasta: 158 },
      },
      {
        titulo: "Show en tarima",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2025",
        descripcion: "Fotografía de eventos.",
        portada: "img/proyectos/eventos/001.webp",
        galeria: { carpeta: "img/proyectos/eventos", desde: 1, hasta: 29 },
      },
      {
        titulo: "Noche violeta",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2025",
        descripcion: "Fotografía de eventos.",
        portada: "img/proyectos/eventos/030.webp",
        galeria: { carpeta: "img/proyectos/eventos", desde: 30, hasta: 102 },
      },
      {
        titulo: "Fiesta en rojo",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2025",
        descripcion: "Fotografía de eventos.",
        portada: "img/proyectos/eventos/103.webp",
        galeria: { carpeta: "img/proyectos/eventos", desde: 103, hasta: 190 },
      },
      {
        titulo: "Mural rosa",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2025",
        descripcion: "Fotografía de eventos.",
        portada: "img/proyectos/eventos/191.webp",
        galeria: { carpeta: "img/proyectos/eventos", desde: 191, hasta: 212 },
      },
      {
        titulo: "Bar y terraza",
        categoria: "Fotografía",
        tipo: "Eventos",
        anio: "2025",
        descripcion: "Fotografía de eventos.",
        portada: "img/proyectos/eventos/213.webp",
        galeria: { carpeta: "img/proyectos/eventos", desde: 213, hasta: 222 },
      },
      {
        titulo: "Manual de marca",
        categoria: "Diseño gráfico",
        tipo: "Identidad de marca",
        anio: "2025",
        descripcion: "Manual de identidad de marca.",
        portada: "img/manual-de-marca-1.webp",
        galeria: { carpeta: "img/proyectos/manual-de-marca", cantidad: 16 },
      },
      {
        titulo: "Logos",
        categoria: "Diseño gráfico",
        tipo: "Logos",
        anio: "2025",
        descripcion: "Diseño de logotipos.",
        portada: "img/proyectos/logos/005.webp",
        galeria: { carpeta: "img/proyectos/logos", cantidad: 8 },
        // Cada logo se ve como su propio archivo en la carpeta
        archivos: ["Logo café.png", "Calma Producción.png", "Logo R morado.png", "Logo R claro.png", "Veritaserum.png", "Choribeta negro.png", "Choribeta rojo.png", "Mesa Diversa UTP.png"],
      },
      {
        titulo: "Flayer",
        categoria: "Diseño gráfico",
        tipo: "Flyers",
        anio: "2025",
        descripcion: "Piezas gráficas y flyers.",
        portada: "img/flayer-1.webp",
        galeria: { carpeta: "img/proyectos/flayer", cantidad: 45 },
        // Cada flyer se ve como su propio archivo en la carpeta (como salen de Illustrator)
        archivos: ["Mesa de trabajo 1.png", "Mesa de trabajo 2.png", "Mesa de trabajo 3.png", "Mesa de trabajo 4.png", "Mesa de trabajo 5.png", "Mesa de trabajo 6.png", "Mesa de trabajo 7.png", "Mesa de trabajo 8.png", "Mesa de trabajo 9.png", "Mesa de trabajo 10.png", "Mesa de trabajo 11.png", "Mesa de trabajo 12.png", "Mesa de trabajo 13.png", "Mesa de trabajo 14.png", "Mesa de trabajo 15.png", "Mesa de trabajo 16.png", "Mesa de trabajo 17.png", "Mesa de trabajo 18.png", "Mesa de trabajo 19.png", "Mesa de trabajo 20.png", "Mesa de trabajo 21.png", "Mesa de trabajo 22.png", "Mesa de trabajo 23.png", "Mesa de trabajo 24.png", "Mesa de trabajo 25.png", "Mesa de trabajo 26.png", "Mesa de trabajo 27.png", "Mesa de trabajo 28.png", "Mesa de trabajo 29.png", "Mesa de trabajo 30.png", "Mesa de trabajo 31.png", "Mesa de trabajo 32.png", "Mesa de trabajo 33.png", "Mesa de trabajo 34.png", "Mesa de trabajo 35.png", "Mesa de trabajo 36.png", "Conferencia JUCO.png", "Open Studio.png", "Liderazgos Diversos.png", "Cronograma Mesa Diversa.png", "Kiki Ball.png", "Kiki Ball - Transitar.png", "Kiki Ball - Mi propia creacion.png", "Kiki Ball - Cambiamos de mundo.png", "Kiki Ball - Save the date.png"],
      },
      {
        titulo: "Camisetas",
        categoria: "Diseño gráfico",
        tipo: "Prendas",
        anio: "2025",
        descripcion: "Diseño de camisetas.",
        portada: "img/camisetas-1.webp",
        galeria: { carpeta: "img/proyectos/camisetas", cantidad: 2 },
        // Cada diseño se ve como su propio archivo en la carpeta
        archivos: ["Camiseta 1.png", "Camiseta 2.png"],
      },
      {
        titulo: "Video 2026",
        categoria: "Video",
        tipo: "Piezas audiovisuales",
        anio: "2026",
        descripcion: "Piezas audiovisuales: grabación y edición.",
        portada: "img/video-2026-poster.webp", // fotograma del mismo video
        salud: true,
        video: "https://www-ccv.adobe.io/v1/player/ccv/AKTuXiKyStm/embed?bgcolor=%23191919&api_key=BehancePro2View",
        galeria: [],
      },
      {
        titulo: "Generación V+ Risaralda",
        categoria: "Diseño web",
        tipo: "Sitios web",
        descripcion: "Entorno virtual de aprendizaje con talleres, laboratorios y cineforos para prevenir las violencias digitales.",
        portada: "img/web/generacion-v-mas-1.webp", // captura de la página de inicio
        galeria: ["img/web/generacion-v-mas-1.webp", "img/web/generacion-v-mas-2.webp"],
        // Sitio en vivo: se abre como una ventana de Safari con la página real
        sitio: "https://www.generacionvmasrisaralda.org",
      },
      {
        titulo: "Este portafolio",
        categoria: "Diseño web",
        tipo: "Sitios web",
        anio: "2026",
        descripcion: "Diseño y desarrollo de este sitio: un escritorio de Mac hecho con HTML, CSS y JavaScript, publicado en GitHub Pages.",
        portada: "img/web/portafolio-1.webp",
        galeria: ["img/web/portafolio-1.webp", "img/web/portafolio-2.webp", "img/web/portafolio-3.webp"],
        // Se abre en vivo, como en Safari (el portafolio dentro del portafolio)
        sitio: "https://bryanpenaloza.github.io/portafolio/anterior/",
        escritorio: false,
      },
    ],
  },

  // ---------- Marcas con las que has colaborado ----------
  // Por ahora no se muestran (se quitó la carpeta "Colaboraciones"); quedan guardadas para después.
  marcas: [
    { nombre: "Calma Producción", logo: "img/proyectos/logos/002.webp" },
    { nombre: "Veritaserum", logo: "img/proyectos/logos/005.webp" },
    { nombre: "Choribeta", logo: "img/proyectos/logos/006.webp" },
    { nombre: "Mesa Diversa", logo: "img/proyectos/logos/008.webp" },
    { nombre: "Marca", logo: "img/proyectos/logos/004.webp" },
    { nombre: "Marca", logo: "img/proyectos/logos/001.webp" },
    { nombre: "LEIB", logo: "" }, // sin logo: se muestra el nombre
  ],

  // ---------- Servicios (documento del escritorio) ----------
  servicios: {
    texto: "Desde la idea hasta la entrega: fotografía, video, diseño y web con una mirada propia y con intención.",
    lista: [
      {
        nombre: "Fotografía",
        texto: "Sesiones de moda, retrato, estudio, eventos y foto fija para marcas, artistas y producciones.",
        incluye: ["Dirección de la sesión", "Iluminación en estudio o locación", "Edición y retoque", "Entrega digital en alta calidad"],
        imagen: "img/proyectos/fotoestudio/008.webp",
      },
      {
        nombre: "Video y edición",
        texto: "Reels, piezas audiovisuales y cobertura de eventos, desde la grabación hasta la edición final.",
        incluye: ["Idea y planeación", "Grabación", "Edición y color", "Formatos para redes"],
        imagen: "img/video-2026-1.webp",
      },
      {
        nombre: "Diseño gráfico",
        texto: "Identidad de marca, logos, flyers y diseño de prendas que comunican quién eres.",
        incluye: ["Logo y manual de marca", "Piezas para redes", "Flyers y afiches", "Diseño de camisetas"],
        imagen: "img/manual-de-marca-1.webp",
      },
      {
        nombre: "Diseño web",
        texto: "Sitios y portafolios a la medida, rápidos, adaptados a celular y fáciles de actualizar.",
        incluye: ["Diseño de la página", "Desarrollo y publicación", "Adaptado a celular", "Conexión de dominio propio"],
        imagen: "img/web/generacion-v-mas-1.webp",
      },
    ],
    // Cómo trabajo, paso a paso
    proceso: [
      { titulo: "Conversamos", texto: "Me cuentas tu idea, tu marca y lo que necesitas." },
      { titulo: "Propuesta", texto: "Te envío una propuesta con alcance, tiempos y valor." },
      { titulo: "Creación", texto: "Producimos: sesión, grabación o diseño, con avances para revisar." },
      { titulo: "Entrega", texto: "Recibes los archivos finales listos para usar." },
    ],
  },

  // ---------- Contacto (correo nuevo, WhatsApp y redes) ----------
  contacto: {
    antes: "Empecemos", // empieza el texto de ejemplo del mensaje
    correo: "bryan.penaloza@utp.edu.co",
    redes: [
      { nombre: "Instagram", url: "https://www.instagram.com/bryan_app1" },
      { nombre: "TikTok", url: "https://www.tiktok.com/@bryan.app" },
      { nombre: "Facebook", url: "https://www.facebook.com/bryan.penaloza.927980" },
      { nombre: "WhatsApp", url: "https://wa.me/573135862530?text=Hola%20Bryan%2C%20estoy%20interesadx%20en%20trabajar%20contigo" },
    ],
    cv: "", // por ejemplo "cv.pdf" (súbelo a la carpeta principal)
  },
};
