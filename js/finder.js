// =====================================================================
//  Íconos de archivos y Finder
// =====================================================================

// Un archivo o una carpeta. Un clic selecciona y doble clic abre (con el dedo, un toque abre).
// Las fotos se ven con su miniatura liviana; la foto grande queda en el.imagen para la vista rápida.
function icono({ nombre, tipo, imagen, abrir, detalle, info, iconoDoc, video, tiempo }) {
  const figura = crear("span", { className: `icono-img${imagen ? " icono-foto" : ""}` }, imagen ? [imagenMini(imagen)] : []);
  if (!imagen) figura.innerHTML = svgIcono(iconoDoc || (tipo === "carpeta" ? "carpeta" : "documento"));
  if (video) figura.append(crear("span", { className: "video-duracion", textContent: tiempo || "▶" }));
  // Si el nombre no cabe, se parte antes de la extensión (IMG_1234 / .JPG), como en macOS
  const ext = /^.+(\.[a-z0-9]{2,4})$/i.exec(nombre)?.[1];
  const el = crear("button", { type: "button", className: `icono icono-${tipo}${video ? " icono-video" : ""}`, "aria-label": `${nombre}${detalle ? `, ${detalle}` : ""}` }, [
    figura,
    crear("span", { className: "icono-nombre" }, ext ? [nombre.slice(0, -ext.length), crear("wbr"), ext] : [nombre]),
    // Información del ítem (cuántos elementos tiene la carpeta), como en el Finder
    tipo === "carpeta" && detalle ? crear("span", { className: "icono-info", textContent: detalle }) : null,
  ]);
  el.imagen = imagen;
  el.info = info || [["Clase", tipo === "carpeta" ? "Carpeta" : "Documento"]];
  el.iconoDoc = iconoDoc;
  el.abrir = () => {
    if (tipo === "carpeta" && !movimientoReducido) {
      el.classList.add("abriendo");
      setTimeout(() => el.classList.remove("abriendo"), 450);
    }
    abrir(el);
  };
  el.addEventListener("click", () => {
    if (el.dataset.arrastrado) return;
    $$(".icono.seleccionado", el.parentElement || document).forEach((x) => x.classList.remove("seleccionado"));
    el.classList.add("seleccionado");
    if (!conMouse) el.abrir();
  });
  el.addEventListener("dblclick", () => el.abrir());
  el.addEventListener("keydown", (e) => e.key === "Enter" && (e.preventDefault(), el.abrir()));
  return el;
}

document.addEventListener("pointerdown", (e) => {
  const zona = e.target.closest(".escritorio, .finder-iconos");
  if (zona && !e.target.closest(".icono")) $$(".icono.seleccionado", zona).forEach((x) => x.classList.remove("seleccionado"));
});

// Datos de un proyecto para "Obtener información"
function infoDe(p) {
  const fotos = fotosDe(p.galeria).length;
  return [
    ["Clase", p.video ? "Video" : p.categoria === "Fotografía" ? "Sesión de fotos" : "Proyecto"],
    ["Área", p.categoria],
    ["Tipo", p.tipo],
    ["Año", p.anio],
    ["Contenido", p.videos?.length ? plural(p.videos.length, "video", "videos") : fotos ? plural(fotos, "imagen", "imágenes") : p.video ? "Video" : ""],
  ].filter(([, valor]) => valor);
}

// Nombre de archivo para lo que no trae el suyo, como lo nombraría una cámara (IMG_1234.JPG)
function nombreCamara(semilla, ext = "JPG") {
  let h = 7;
  for (const c of semilla) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `IMG_${1000 + (h % 9000)}.${ext}`;
}

// Diseños viejos sin nombre original: como los exporta Illustrator
function nombreMesa(semilla) {
  let h = 3;
  for (const c of semilla) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `Mesa de trabajo ${1 + (h % 40)}.png`;
}

// Cada foto de un proyecto como un archivo suelto, con el nombre original del archivo
function archivosDe(p) {
  return fotosDe(p.galeria).map((src, i) => {
    const nombre = p.archivos?.[i] || nombreCamara(src);
    return {
      nombre,
      tipo: "documento",
      imagen: src,
      detalle: p.titulo,
      info: [["Clase", /\.png$/i.test(nombre) ? "Imagen PNG" : "Imagen JPEG"], ["Proyecto", p.titulo], ["Tipo", p.tipo], ["Año", p.anio]].filter(([, valor]) => valor),
      abrir: (o) => abrirSesion(p, o, i),
    };
  });
}

// En el Finder: los proyectos con nombres originales se ven como sus archivos sueltos
const comoArchivos = (p) => (p.archivos ? archivosDe(p) : [itemProyecto(p)]);

// "www.sitio.org" → "sitio.org"
const dominioDe = (url) => new URL(url).hostname.replace(/^www\./, "");

function itemProyecto(p) {
  const fotos = fotosDe(p.galeria).length;
  return {
    // Un sitio web se ve con su dirección, como un enlace guardado
    nombre: p.sitio ? dominioDe(p.sitio) : p.titulo,
    tipo: "documento",
    imagen: p.portada,
    detalle: [p.tipo, p.anio, p.videos?.length ? plural(p.videos.length, "video", "videos") : p.video ? "video" : fotos ? plural(fotos, "foto", "fotos") : ""].filter(Boolean).join(" · "),
    info: infoDe(p),
    abrir: (o) => abrirSesion(p, o),
  };
}

const infoCarpeta = (n, cosa = ["proyecto", "proyectos"]) => [
  ["Clase", "Carpeta"],
  ["Contiene", plural(n, ...cosa)],
];

const finder = { area: null, tipo: null, adelante: null, busqueda: "" };

// Símbolos de la barra lateral (al estilo de los SF Symbols), en el color de acento
const GLIFOS_LATERAL = {
  "Fotografía": '<path d="M2.6 5.4h2.1l1.2-1.6h4.2l1.2 1.6h2.1a1.1 1.1 0 0 1 1.1 1.1v5.6a1.1 1.1 0 0 1-1.1 1.1H2.6a1.1 1.1 0 0 1-1.1-1.1V6.5a1.1 1.1 0 0 1 1.1-1.1z"/><circle cx="8" cy="9.1" r="2.3"/>',
  Video: '<rect x="1.7" y="3.3" width="12.6" height="9.4" rx="2.1"/><path d="M6.7 6.2v3.6L9.8 8z" fill="currentColor" stroke="none"/>',
  "Diseño gráfico": '<path d="M10.9 2.5 13.5 5.1 5.9 12.7l-3.5.9.9-3.5z"/><path d="M9.4 4l2.6 2.6"/>',
  "Diseño web": '<circle cx="8" cy="8" r="6.1"/><path d="M1.9 8h12.2M8 1.9c1.8 1.7 2.7 3.7 2.7 6.1S9.8 12.4 8 14.1M8 1.9C6.2 3.6 5.3 5.6 5.3 8s.9 4.4 2.7 6.1"/>',
};
const glifoLateral = (nombre) =>
  `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${
    GLIFOS_LATERAL[nombre] || '<path d="M1.8 4.5a1 1 0 0 1 1-1h3.1l1.3 1.4h6a1 1 0 0 1 1 1v6.6a1 1 0 0 1-1 1H2.8a1 1 0 0 1-1-1z"/>'
  }</svg>`;

function abrirFinder(area, origen) {
  finder.area = area || categorias()[0];
  finder.tipo = null;
  finder.adelante = null;
  finder.busqueda = "";
  let v = ventanas.get("finder");
  if (!v) {
    const lateral = crear("aside", { className: "finder-lateral" }, [crear("p", { textContent: "Favoritos" })]);
    const atras = crear("button", { type: "button", className: "finder-nav finder-atras", "aria-label": "Atrás", dataset: { tip: "Atrás" }, innerHTML: CHEVRON_IZQ });
    const adelante = crear("button", { type: "button", className: "finder-nav finder-adelante", "aria-label": "Adelante", dataset: { tip: "Adelante" }, innerHTML: CHEVRON_DER });
    const buscador = crear("input", { type: "search", placeholder: "Buscar", "aria-label": "Buscar en esta carpeta", spellcheck: false, autocomplete: "off" });
    atras.addEventListener("click", () => {
      finder.adelante = finder.tipo;
      finder.tipo = null;
      pintarFinder();
    });
    adelante.addEventListener("click", () => {
      if (!finder.adelante) return;
      finder.tipo = finder.adelante;
      finder.adelante = null;
      pintarFinder();
    });
    buscador.addEventListener("input", () => {
      finder.busqueda = buscador.value.trim();
      pintarFinder();
    });
    buscador.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !buscador.value) return;
      e.stopPropagation();
      buscador.value = "";
      finder.busqueda = "";
      pintarFinder();
    });
    const contenido = crear("div", { className: "finder" }, [
      lateral,
      crear("div", { className: "finder-principal" }, [
        crear("div", { className: "finder-barra" }, [
          crear("span", { className: "grupo-glass" }, [atras, adelante]),
          crear("div", { className: "barra-titulos" }, [crear("strong", { className: "finder-ruta" }), crear("span", { className: "finder-cuenta" })]),
          crear("label", { className: "buscador" }, [crear("span", { className: "buscador-lupa", innerHTML: svgIcono("buscar") }), buscador]),
        ]),
        crear("div", { className: "finder-iconos" }),
      ]),
    ]);
    v = abrirVentana({ id: "finder", titulo: "Proyectos", contenido, ancho: 880, alto: 560, clase: "ventana-finder ventana-unificada", origen });
    categorias().forEach((a) => {
      const b = crear("button", { type: "button", dataset: { area: a } }, [crear("span", { className: "glifo", innerHTML: glifoLateral(a) }), crear("span", { textContent: a })]);
      b.addEventListener("click", () => {
        finder.area = a;
        finder.tipo = null;
        finder.adelante = null;
        pintarFinder();
      });
      lateral.append(b);
    });
  } else {
    alFrente(v);
  }
  const campo = $(".buscador input", v);
  if (campo) campo.value = "";
  pintarFinder();
}

// Cada video de la categoría Video como un archivo propio
function videosSueltos() {
  return DATOS.proyectos.lista
    .filter((p) => p.categoria === "Video")
    // Primero los videos de marca y otros temas; los de salud (que son muchos) van al final
    .map((p, orden) => ({ p, orden, peso: p.salud || /salud/i.test(p.titulo) ? 2 : /UTP/.test(p.titulo) ? 1 : 0 }))
    .sort((a, b) => a.peso - b.peso || a.orden - b.orden)
    .map(({ p }) => p)
    .flatMap((p) =>
      p.videos?.length
        ? p.videos.map((x, i) => ({
            nombre: x.titulo,
            tipo: "documento",
            imagen: x.poster,
            detalle: duracion(x.dur) || "video",
            video: true,
            tiempo: duracion(x.dur),
            info: [["Clase", "Video"], ["Archivo", x.archivo], ["Proyecto", p.titulo], ["Duración", duracion(x.dur)], ["Año", p.anio]].filter(([, valor]) => valor),
            abrir: (o) => abrirVideos(p, o, i),
          }))
        : [{ ...itemProyecto(p), video: true }]
    );
}

function pintarFinder() {
  const v = ventanas.get("finder");
  if (!v) return;
  const { area, tipo, busqueda } = finder;
  $$(".finder-lateral button", v).forEach((b) => b.classList.toggle("activo", b.dataset.area === area));
  $(".finder-atras", v).disabled = !tipo || Boolean(busqueda);
  $(".finder-adelante", v).disabled = Boolean(tipo) || !finder.adelante || Boolean(busqueda);
  const titulo = tipo || area;
  $(".finder-ruta", v).textContent = busqueda ? `Resultados de “${busqueda}”` : titulo;
  $(".v-titulo", v).textContent = titulo;
  v.setAttribute("aria-label", titulo);

  let items;
  let fotos = 0;
  const q = sinAcentos(busqueda);
  if (area === "Video") {
    // Todos los videos sueltos, uno por uno (sin carpetas)
    items = videosSueltos().filter((x) => !q || sinAcentos(x.nombre).includes(q));
  } else if (q) {
    // Buscar dentro de toda el área, como el buscador del Finder
    const encontrados = DATOS.proyectos.lista.filter((p) => p.categoria === area && sinAcentos(`${p.titulo} ${p.tipo || ""} ${p.anio || ""}`).includes(q));
    items = DATOS.proyectos.lista
      .filter((p) => p.categoria === area)
      .flatMap((p) => {
        const coincide = encontrados.includes(p);
        if (!p.archivos) return coincide ? [itemProyecto(p)] : [];
        return archivosDe(p).filter((x) => coincide || sinAcentos(x.nombre).includes(q));
      });
    fotos = totalFotos(encontrados);
  } else {
    const proyectos = DATOS.proyectos.lista.filter((p) => p.categoria === area && (!tipo || p.tipo === tipo));
    const tipos = tiposDe(area);
    const conCarpetas = !tipo && tipos.length > 1 && tipos.some((t) => proyectos.filter((p) => p.tipo === t).length > 1);
    // Cuántos archivos se ven dentro de cada carpeta (las sesiones con nombres originales cuentan foto por foto)
    const cuantos = (t) => proyectos.filter((p) => p.tipo === t).reduce((n, p) => n + (p.archivos ? fotosDe(p.galeria).length : 1), 0);
    items = conCarpetas
      ? tipos.map((t) => ({
          nombre: t,
          tipo: "carpeta",
          detalle: plural(cuantos(t), "elemento", "elementos"),
          info: infoCarpeta(cuantos(t), ["elemento", "elementos"]),
          abrir: () => {
            finder.tipo = t;
            finder.adelante = null;
            pintarFinder();
          },
        }))
      : proyectos.flatMap(comoArchivos);
    fotos = totalFotos(proyectos);
  }
  $(".finder-cuenta", v).textContent = items.length ? [plural(items.length, area === "Video" ? "video" : "elemento", area === "Video" ? "videos" : "elementos"), fotos ? plural(fotos, "foto", "fotos") : ""].filter(Boolean).join(" · ") : "Sin resultados";
  $(".finder-iconos", v).replaceChildren(...items.map(icono));
}
