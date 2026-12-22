// =====================================================================
//  Base: utilidades, textos y notificaciones
//  El portafolio es un escritorio de Mac: archivos sueltos, carpetas, dock y ventanas.
//  Todo el contenido sale de DATOS (datos.js). Normalmente no necesitas editar estos archivos.
// =====================================================================

const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];
const movimientoReducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const conMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
// "Celular" es la vista vertical angosta (pantalla de inicio estilo iPhone). Con el celular de lado se ve el escritorio.
const esCelular = () => innerWidth <= 700 && innerHeight > innerWidth;
// Un teléfono (táctil y de pantalla pequeña), esté vertical u horizontal
const esTelefono = () => matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;

// =====================================================================
//  Utilidades
// =====================================================================

function crear(etiqueta, props = {}, hijos = []) {
  const el = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(props)) {
    if (valor === undefined || valor === null) continue;
    if (clave === "dataset") Object.assign(el.dataset, valor);
    else if (clave === "style") el.style.cssText = valor;
    else if (clave in el) el[clave] = valor;
    else el.setAttribute(clave, valor);
  }
  el.append(...[].concat(hijos).filter(Boolean));
  return el;
}

// Escribe un texto convirtiendo *así* en cursiva
function conEnfasis(el, texto) {
  texto.split(/(\*[^*]+\*)/).filter(Boolean).forEach((t) => {
    el.append(t.startsWith("*") ? crear("em", { textContent: t.slice(1, -1) }) : t);
  });
  return el;
}

function numero(i) {
  return String(i + 1).padStart(2, "0");
}

function plural(n, uno, varios) {
  return `${n} ${n === 1 ? uno : varios}`;
}

function slug(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Números "al azar" que se repiten con la misma semilla: el escritorio queda igual
// mientras estás en la página (aunque cambie el tamaño de la ventana) y cambia en cada visita
function aleatorio(semilla) {
  return () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Convierte enlaces de YouTube o Vimeo en su versión para incrustar
// (los reproductores que ya son "/embed", como los de Adobe, se usan tal cual)
function embed(url) {
  let m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1`;
  m = url.match(/vimeo\.com\/(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  if (/^https:\/\/.*\/embed/.test(url)) return url;
  return null;
}

// Íconos pequeños de las barras de herramientas
const svgTrazo = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHEVRON_IZQ = svgTrazo("M10 3 5 8l5 5");
const CHEVRON_DER = svgTrazo("M6 3l5 5-5 5");
const ICONO_PAUSA = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="2.6" height="10" rx="1" fill="currentColor"/><rect x="9.4" y="3" width="2.6" height="10" rx="1" fill="currentColor"/></svg>`;
const ICONO_PLAY = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6c0 .6.6.9 1.1.6l7.2-4.8a.7.7 0 0 0 0-1.2L6.1 2.6C5.6 2.3 5 2.6 5 3.2z" fill="currentColor"/></svg>`;

const ICONO_SOL = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"/></svg>`;
const ICONO_DOCK = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="1.5" y="9.5" width="13" height="4.5" rx="2"/><rect x="4" y="3" width="3.4" height="3.4" rx="0.9"/><rect x="8.6" y="3" width="3.4" height="3.4" rx="0.9"/></svg>`;
const ICONO_MISSION = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="1.5" y="2.5" width="5.6" height="4.6" rx="1"/><rect x="8.9" y="2.5" width="5.6" height="4.6" rx="1"/><rect x="4.2" y="9" width="7.6" height="4.6" rx="1"/></svg>`;
const ICONO_ORDENAR = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="2" y="2" width="4.6" height="4.6" rx="1.1"/><rect x="9.4" y="2" width="4.6" height="4.6" rx="1.1"/><rect x="2" y="9.4" width="4.6" height="4.6" rx="1.1"/><rect x="9.4" y="9.4" width="4.6" height="4.6" rx="1.1"/></svg>`;
const ICONO_ENVIAR = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M14.4 1.6 1.7 6.9l5.2 2.2 2.2 5.2z"/><path d="M6.9 9.1l7.5-7.5"/></svg>`;
const ICONO_SOBRE = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"><rect x="1.8" y="3.4" width="12.4" height="9.2" rx="1.8"/><path d="m2.4 4.4 5.6 4.2 5.6-4.2"/></svg>`;

// Imagen, video o espacio reservado
function media({ imagen = "", video = "", poster = "" } = {}) {
  if (video) {
    const url = embed(video);
    if (url) return crear("iframe", { src: url, title: "Video", allow: "autoplay; fullscreen; picture-in-picture", allowFullscreen: true });
    const v = crear("video", { src: video, playsInline: true, preload: "metadata", controls: true, autoplay: true });
    if (poster || imagen) v.poster = poster || imagen;
    return v;
  }
  if (imagen) return crear("img", { src: imagen, alt: "", loading: "lazy", draggable: false });
  return crear("div", { className: "hueco" });
}

// Miniatura liviana de una foto (img/mini/…, la crea herramientas/miniaturas.py).
// Los íconos, el Finder y las listas usan la miniatura; la foto grande se carga solo al abrirla.
function mini(src) {
  return /^img\/(?!mini\/|iconos\/)[^?#]+\.(webp|jpe?g|png)$/i.test(src || "") ? src.replace(/^img\//, "img/mini/").replace(/\.(jpe?g|png)$/i, ".webp") : src;
}

// Imagen liviana que, si su miniatura todavía no existe, usa la foto grande
function imagenMini(src, props = {}) {
  const img = crear("img", { src: mini(src), alt: "", loading: "lazy", decoding: "async", draggable: false, ...props });
  if (img.src !== new URL(src, location.href).href) img.addEventListener("error", () => (img.src = src), { once: true });
  return img;
}

// 75 → "1:15"
function duracion(segundos) {
  return segundos ? `${Math.floor(segundos / 60)}:${String(Math.round(segundos % 60)).padStart(2, "0")}` : "";
}

// Ejecuta algo justo al cambiar cada minuto (para los relojes). Devuelve cómo detenerlo.
function cadaMinuto(fn) {
  fn();
  let intervalo;
  const espera = setTimeout(() => {
    fn();
    intervalo = setInterval(fn, 60000);
  }, 60000 - (Date.now() % 60000) + 30);
  return () => {
    clearTimeout(espera);
    clearInterval(intervalo);
  };
}

// Anima un valor de 0 a 1 en cada cuadro (para lo que CSS no puede animar solo)
function animar(duracion, alCuadro, curva = (t) => t) {
  return new Promise((listo) => {
    const inicio = performance.now();
    const cuadro = (ahora) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      alCuadro(curva(t), t);
      if (t < 1) requestAnimationFrame(cuadro);
      else listo();
    };
    requestAnimationFrame(cuadro);
  });
}
const suaveEntradaSalida = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// La galería puede ser una lista de rutas, { carpeta, cantidad } o { carpeta, desde, hasta }:
// { carpeta: "img/proyectos/moda", desde: 24, hasta: 45 } → img/proyectos/moda/024.webp … 045.webp
function fotosDe(galeria) {
  if (Array.isArray(galeria)) return galeria;
  if (!galeria?.carpeta) return [];
  const desde = galeria.desde || 1;
  const hasta = galeria.hasta || galeria.cantidad || 0;
  return Array.from({ length: Math.max(0, hasta - desde + 1) }, (_, n) =>
    `${galeria.carpeta}/${String(desde + n).padStart(3, "0")}.webp`);
}

function totalFotos(proyectos) {
  return proyectos.reduce((t, p) => t + fotosDe(p.galeria).length, 0);
}

// Áreas en el orden de datos.js (más cualquier otra que aparezca en los proyectos)
function categorias() {
  const usadas = DATOS.proyectos.lista.map((p) => p.categoria).filter(Boolean);
  return [...new Set([...(DATOS.proyectos.categorias || []), ...usadas])];
}

function tiposDe(cat) {
  return [...new Set(DATOS.proyectos.lista.filter((p) => p.categoria === cat).map((p) => p.tipo).filter(Boolean))];
}

function proyectoPorTitulo(titulo) {
  return DATOS.proyectos.lista.find((p) => p.titulo === titulo);
}

function red(nombre) {
  return DATOS.contacto.redes.find((r) => r.nombre === nombre && r.url);
}

// Número de WhatsApp tomado del enlace wa.me de tus redes
function numeroWhatsApp() {
  const wa = DATOS.contacto.redes.find((r) => /wa\.me\/\d+/.test(r.url));
  return wa ? wa.url.match(/wa\.me\/(\d+)/)[1] : "";
}

// Notificación al estilo macOS: entra por la derecha y se va sola
function aviso(texto, { titulo = DATOS.nombre, icono = "finder", duracion = 4200 } = {}) {
  const pila = $("#aviso");
  const n = crear("div", { className: "notificacion" }, [
    crear("button", { type: "button", className: "notif-cerrar", "aria-label": "Cerrar notificación" }),
    crear("span", { className: "notif-icono", innerHTML: svgIcono(icono) }),
    crear("div", { className: "notif-texto" }, [crear("strong", { textContent: titulo }), crear("span", { textContent: texto })]),
    crear("time", { className: "notif-hora", textContent: "ahora" }),
  ]);
  const quitar = () => {
    if (n.classList.contains("saliendo")) return;
    n.classList.add("saliendo");
    setTimeout(() => n.remove(), movimientoReducido ? 0 : 300);
  };
  n.addEventListener("click", quitar);
  pila.prepend(n);
  [...pila.children].slice(3).forEach((x) => x.remove());
  let espera = setTimeout(quitar, duracion);
  n.addEventListener("pointerenter", () => clearTimeout(espera));
  n.addEventListener("pointerleave", () => (espera = setTimeout(quitar, 1800)));
}

async function copiarCorreo() {
  try {
    await navigator.clipboard.writeText(DATOS.contacto.correo);
    aviso(DATOS.contacto.correo, { titulo: "Correo copiado", icono: "mail" });
  } catch {
    location.href = `mailto:${DATOS.contacto.correo}`;
  }
}

function boton(texto, accion, clase = "") {
  const b = crear("button", { type: "button", className: `boton ${clase}`, textContent: texto });
  if (accion) b.addEventListener("click", accion);
  return b;
}
