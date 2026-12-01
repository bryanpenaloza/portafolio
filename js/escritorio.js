// =====================================================================
//  Escritorio: archivos sueltos, orden y fondo de pantalla
// =====================================================================

function itemsEscritorio() {
  const carpetas = [
    ...categorias().map((cat) => ({ nombre: cat, tipo: "carpeta", info: infoCarpeta(DATOS.proyectos.lista.filter((p) => p.categoria === cat).length), abrir: (o) => abrirFinder(cat, o) })),
  ];
  const documentos = [
    { nombre: "Sobre mí", tipo: "documento", iconoDoc: "doc-sobre", info: [["Clase", "Documento"], ["Contenido", "Quién soy, mis herramientas y mis redes"]], abrir: abrirSobre },
    { nombre: "Servicios", tipo: "documento", iconoDoc: "doc-servicios", info: [["Clase", "Documento"], ["Contenido", plural(DATOS.servicios.lista.length, "servicio", "servicios")]], abrir: abrirServicios },
  ];
  // Tus fotos favoritas y los proyectos que no son de fotografía, como archivos sueltos
  const fotos = (DATOS.seleccion?.fotos || []).map((f) => {
    const p = proyectoPorTitulo(f.titulo);
    const i = p ? fotosDe(p.galeria).indexOf(f.imagen) : -1;
    return { nombre: nombreCamara(f.imagen), tipo: "documento", imagen: f.imagen, detalle: f.titulo, info: p ? infoDe(p) : undefined, abrir: (o) => p && abrirSesion(p, o, Math.max(0, i)) };
  });
  // Una foto de cada sesión nueva, con el nombre que tiene en tu carpeta
  // Sin nombres repetidos en el escritorio (como en una carpeta real)
  const usados = new Set();
  const elegir = (lista) => {
    const x = lista.find((a) => !usados.has(a.nombre)) || lista[0];
    usados.add(x.nombre);
    return x;
  };
  const nuevas = DATOS.proyectos.lista.filter((p) => p.categoria === "Fotografía" && p.archivos && p.escritorio !== false).map((p) => elegir(archivosDe(p)));
  const otros = DATOS.proyectos.lista
    .filter((p) => p.categoria !== "Fotografía" && p.portada && p.escritorio !== false)
    .map((p) => {
      if (p.archivos) return elegir(archivosDe(p));
      if (p.videos?.length) {
        const x = p.videos[0];
        return { ...itemProyecto(p), nombre: x.archivo || nombreCamara(x.video, "MOV"), imagen: x.poster, abrir: (o) => abrirVideos(p, o, 0) };
      }
      const nombre = p.sitio ? dominioDe(p.sitio) : p.categoria === "Video" ? nombreCamara(p.portada, "MOV") : p.categoria === "Diseño gráfico" ? nombreMesa(p.titulo) : p.titulo;
      return { ...itemProyecto(p), nombre };
    });
  // Intercala carpetas y documentos entre las fotos para que se vea natural
  const sueltos = [...fotos, ...nuevas, ...otros];
  const fijos = [...carpetas, ...documentos];
  const mezcla = [];
  const paso = Math.max(1, Math.floor(sueltos.length / fijos.length));
  sueltos.forEach((x, i) => {
    if (i % paso === 0 && fijos.length) mezcla.push(fijos.shift());
    mezcla.push(x);
  });
  return [...mezcla, ...fijos];
}

// Dónde se ve tu nombre en el reel de fondo. El video se recorta para cubrir la pantalla,
// así que la zona se calcula según el tamaño de la pantalla.
function zonaTitulo(capa) {
  const reel = FONDOS.find((f) => f.zonaLibre);
  if (!reel) return null;
  const z = reel.zonaLibre;
  // En pantallas verticales (celular) el video se ve completo; en las horizontales llena la pantalla
  const escala = (innerHeight > innerWidth ? Math.min : Math.max)(innerWidth / reel.ancho, innerHeight / reel.alto);
  const vw = reel.ancho * escala;
  const vh = reel.alto * escala;
  const ox = (innerWidth - vw) / 2 - capa.left;
  const oy = (innerHeight - vh) / 2 - capa.top;
  const margen = 20;
  return { left: ox + z.x * vw - margen, right: ox + (z.x + z.w) * vw + margen, top: oy + z.y * vh - margen, bottom: oy + (z.y + z.h) * vh + margen };
}

// Reparte los íconos alrededor de tu nombre, sin taparlo ni tapar el dock.
// Cada ícono guarda un retraso según su distancia a tu nombre: al entrar aparecen como una onda.
let semillaEscritorio = Math.floor(Math.random() * 1e9);
function ordenarEscritorio(semilla = semillaEscritorio) {
  semillaEscritorio = semilla;
  const iconos = $$("#archivos > .icono");
  if (esCelular()) return ordenarCelular(iconos, semilla);
  $("#archivos").style.height = "";
  const r = aleatorio(semilla);
  const capa = $("#archivos").getBoundingClientRect();

  const dock = $("#dock").getBoundingClientRect();
  const titulo = zonaTitulo(capa);
  // En celular los íconos son un poco más angostos (ver estilos.css) y caben más
  const celular = esCelular();
  const anchoIcono = celular ? 86 : 98;
  const altoIcono = celular ? 92 : 100;
  // Zona donde pueden caer: todo el escritorio menos la franja del dock (ni a sus lados) y tu nombre
  const minX = celular ? 4 : 14;
  const maxX = capa.width - anchoIcono - (celular ? 4 : 14);
  const minY = 8;
  const maxY = dock.top - capa.top - altoIcono - (celular ? 14 : 34);
  const libre = (x, y) => !(titulo && x < titulo.right && x + anchoIcono > titulo.left && y < titulo.bottom && y + altoIcono > titulo.top);
  // Desordenados a propósito, como un escritorio de verdad: cada ícono prueba varios puntos al azar
  // (con más suerte cerca del centro) y se queda con el que esté más lejos de los demás.
  // Así quedan sueltos y sin filas, a veces un poco encimados, pero sin amontonarse.
  const puestos = [];
  const azarX = () => minX + (maxX - minX) * (r() < 0.45 ? (r() + r() + r()) / 3 : r());
  const azarY = () => minY + (maxY - minY) * r();
  const separacion = (x, y) => puestos.reduce((m, [px, py]) => Math.min(m, Math.hypot((x - px) / 1.15, y - py)), Infinity);
  // Si no caben todos, primero van carpetas y documentos; sobran fotos (siguen en "Selección")
  const prioridad = (el) => (el.querySelector(".icono-foto") ? 1 : 0);
  const orden = [...iconos].sort((a, b) => prioridad(a) - prioridad(b) || r() - 0.5);
  orden.forEach((el) => {
    let mejor = null;
    let distancia = -1;
    // En celular no se enciman nunca: solo valen los lugares donde el ícono cabe entero
    const choca = (x, y) => celular && puestos.some(([px, py]) => Math.abs(x - px) < anchoIcono - 2 && Math.abs(y - py) < altoIcono - 4);
    for (let k = 0; k < (celular ? 160 : 64); k++) {
      const x = azarX();
      const y = azarY();
      if (!libre(x, y) || choca(x, y)) continue;
      const d = separacion(x, y);
      if (d > distancia) [mejor, distancia] = [[x, y], d];
    }
    // Demasiado encimado: mejor no mostrarlo (sigue en su carpeta)
    el.hidden = !mejor || (!celular && distancia < 62);
    if (el.hidden) return;
    puestos.push(mejor);
    el.style.left = `${Math.round(mejor[0])}px`;
    el.style.top = `${Math.round(mejor[1])}px`;
  });
  // La onda sale desde tu nombre (o desde el centro, con los otros fondos)
  const cx = titulo ? (titulo.left + titulo.right) / 2 : capa.width / 2;
  const cy = titulo ? (titulo.top + titulo.bottom) / 2 : capa.height / 2;
  const lejos = Math.hypot(Math.max(cx, capa.width - cx), Math.max(cy, capa.height - cy));
  iconos.forEach((el) => {
    const d = Math.hypot(el.offsetLeft + anchoIcono / 2 - cx, el.offsetTop + altoIcono / 2 - cy);
    el.style.setProperty("--retraso", `${Math.round(40 + (d / lejos) * 520)}ms`);
  });
}

// Celular: el mismo escritorio, regado al azar, pero más largo que la pantalla para que quepan
// todos los archivos sin encimarse (se recorre con el dedo). Arriba queda libre el reel con tu nombre;
// las carpetas y los documentos caen en la primera pantalla.
function ordenarCelular(iconos, semilla) {
  const r = aleatorio(semilla);
  const capa = $("#archivos");
  const ancho = capa.clientWidth;
  const anchoIcono = 86;
  const altoIcono = 100;
  const arriba = Math.round(innerWidth * 0.5625) + 4; // debajo del reel
  const primeraPantalla = innerHeight - 24 - 84; // hasta el dock
  const porFila = Math.max(1, Math.floor(ancho / (anchoIcono + 4)));
  let alto = arriba + Math.ceil(iconos.length / porFila) * (altoIcono + 34) + 110;
  const puestos = [];
  const choca = (x, y) => puestos.some(([px, py]) => Math.abs(x - px) < anchoIcono && Math.abs(y - py) < altoIcono);
  const colocar = (hasta) => {
    let mejor = null;
    let distancia = -1;
    for (let k = 0; k < 220; k++) {
      const x = 4 + r() * (ancho - anchoIcono - 8);
      const y = arriba + r() * Math.max(0, hasta - arriba - altoIcono);
      if (choca(x, y)) continue;
      const d = puestos.reduce((m, [px, py]) => Math.min(m, Math.hypot(x - px, y - py)), Infinity);
      if (d > distancia) [mejor, distancia] = [[x, y], d];
    }
    return mejor;
  };
  const esFoto = (el) => Boolean(el.querySelector(".icono-foto"));
  const orden = [...iconos.filter((el) => !esFoto(el)), ...iconos.filter(esFoto).sort(() => r() - 0.5)];
  orden.forEach((el) => {
    let lugar = colocar(esFoto(el) ? alto : Math.max(arriba + altoIcono * 2, primeraPantalla));
    while (!lugar) {
      alto += altoIcono; // si no cabe, el escritorio se alarga un poco
      lugar = colocar(alto);
    }
    puestos.push(lugar);
    el.hidden = false;
    el.style.left = `${Math.round(lugar[0])}px`;
    el.style.top = `${Math.round(lugar[1])}px`;
    el.style.setProperty("--retraso", `${Math.round(Math.min(lugar[1] - arriba, 900) * 0.6)}ms`);
  });
  capa.style.height = `${Math.max(alto, primeraPantalla)}px`;
}

function construirEscritorio() {
  document.title = `${DATOS.nombre} — Portafolio`;

  const capa = $("#archivos");
  itemsEscritorio().forEach((item) => {
    const el = icono(item);
    capa.append(el);
    if (conMouse) {
      arrastrar(el, (dx, dy, inicio) => {
        el.style.left = `${inicio.left + dx}px`;
        el.style.top = `${inicio.top + dy}px`;
      });
    }
  });
  // La primera vez se acomodan sin deslizarse; después (al "Ordenar") se deslizan a su nuevo lugar
  capa.classList.add("quieto");
  ordenarEscritorio();
  requestAnimationFrame(() => requestAnimationFrame(() => capa.classList.remove("quieto")));
  seleccionConMarco();
  $("#escritorio").addEventListener("pointerdown", enfocarEscritorio);
  let espera;
  let anchoPrevio = innerWidth;
  addEventListener("resize", () => {
    // En celular la barra del navegador aparece y se esconde al deslizar: eso no debe reordenar
    if (esCelular() && innerWidth === anchoPrevio) return;
    anchoPrevio = innerWidth;
    clearTimeout(espera);
    espera = setTimeout(() => ordenarEscritorio(), 120);
  });
  cambiarFondo(fondoGuardado(), true);
}

// Selección con marco: arrastra sobre el escritorio vacío para seleccionar varios archivos
function seleccionConMarco() {
  if (!conMouse) return;
  $("#escritorio").addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || esCelular() || e.target.closest(".icono")) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const marco = crear("div", { className: "marco-seleccion", "aria-hidden": "true" });
    const iconos = $$("#archivos > .icono:not([hidden])").map((el) => [el, el.getBoundingClientRect()]);
    let visible = false;
    const mover = (ev) => {
      const x = Math.min(x0, ev.clientX);
      const y = Math.min(y0, ev.clientY);
      const w = Math.abs(ev.clientX - x0);
      const h = Math.abs(ev.clientY - y0);
      if (!visible) {
        if (w + h < 5) return;
        visible = true;
        document.body.append(marco);
      }
      Object.assign(marco.style, px({ left: x, top: y, width: w, height: h }));
      iconos.forEach(([el, r]) => el.classList.toggle("seleccionado", r.left < x + w && r.right > x && r.top < y + h && r.bottom > y));
    };
    const soltar = () => {
      removeEventListener("pointermove", mover);
      marco.remove();
    };
    addEventListener("pointermove", mover);
    addEventListener("pointerup", soltar, { once: true });
  });
}

// Fondo de pantalla: tu reel en video (por defecto) o manchas de color que se mueven despacio.
// Con clic derecho, con el botón de control de arriba o en "Ayuda" se cambia.
const FONDOS = [
  // zonaLibre: dónde está tu nombre dentro del video (proporciones de 0 a 1); los archivos no la tapan
  { nombre: "Reel 2026", video: "videos/reel.mp4", poster: "img/reel-fondo.webp", base: "#111111", oscuro: true, ancho: 1280, alto: 720, zonaLibre: { x: 0.15, y: 0.405, w: 0.7, h: 0.16 } },
  { nombre: "Grafito", base: "#17171d", colores: ["#5b3fd6", "#1f6fd1", "#c8457a", "#248a85"], oscuro: true },
  { nombre: "Medianoche", base: "#0d0b18", colores: ["#3b1f8f", "#6d28d9", "#1d3f8f", "#7a1f5c"], oscuro: true },
  { nombre: "Aurora", base: "#eceeff", colores: ["#b6a4ff", "#8ad0ff", "#ffc2d6", "#ffe0a3"] },
  { nombre: "Atardecer", base: "#fff0e8", colores: ["#ff9a8b", "#ffcf71", "#c49bff", "#ff7eb3"] },
  { nombre: "Océano", base: "#e6f5ff", colores: ["#6ec6ff", "#7b8cff", "#9cefdc", "#c7b6ff"] },
];
let fondoActual = 0;
function videoFondo() {
  let v = $("#fondo .fondo-video");
  if (!v) {
    v = crear("video", { className: "fondo-video", muted: true, loop: true, playsInline: true, preload: "auto" });
    v.setAttribute("muted", "");
    v.setAttribute("aria-hidden", "true");
    $("#fondo").prepend(v);
    // Si el navegador lo pausa (por ejemplo al volver a la pestaña), sigue reproduciendo
    const seguir = () => $("#fondo").classList.contains("con-video") && !document.hidden && !movimientoReducido && v.play().catch(() => {});
    v.addEventListener("pause", seguir);
    document.addEventListener("visibilitychange", seguir);
  }
  return v;
}
function cambiarFondo(n = fondoActual + 1, silencioso = false) {
  fondoActual = ((n % FONDOS.length) + FONDOS.length) % FONDOS.length;
  const f = FONDOS[fondoActual];
  const fondo = $("#fondo");
  if (!$(".mancha", fondo)) fondo.append(...[1, 2, 3, 4].map((i) => crear("span", { className: `mancha mancha-${i}` })));
  fondo.style.backgroundColor = f.base;
  if (f.colores) $$(".mancha", fondo).forEach((m, i) => (m.style.backgroundColor = f.colores[i]));
  const v = videoFondo();
  fondo.classList.toggle("con-video", Boolean(f.video));
  if (f.video) {
    if (!v.src.endsWith(f.video)) {
      v.poster = f.poster || "";
      v.src = f.video;
    }
    v.muted = true;
    if (!movimientoReducido) v.play().catch(() => {});
  } else {
    v.pause();
  }
  document.body.classList.toggle("oscuro", Boolean(f.oscuro));
  if (!silencioso) aviso(f.nombre, { titulo: "Fondo de pantalla", icono: "fotos", duracion: 2600 });
  try {
    localStorage.setItem("fondo-v2", fondoActual);
  } catch {}
}

function fondoGuardado() {
  try {
    return Number(localStorage.getItem("fondo-v2")) || 0;
  } catch {
    return 0;
  }
}

// Clic en el escritorio: el escritorio pasa a ser lo activo y las ventanas quedan inactivas, como en macOS
function enfocarEscritorio() {
  $$(".ventana.activa").forEach((x) => x.classList.remove("activa"));
  document.body.classList.add("escritorio-activo");
  actualizarDock();
}
