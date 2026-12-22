// =====================================================================
//  Ventanas, con los detalles de macOS:
//  · se abren con zoom desde el ícono que las abrió y vuelven a él al cerrarse
//  · se minimizan al dock (efecto "escala") y se restauran desde su miniatura
//  · se mueven desde la barra de título o la barra de herramientas
//  · al arrastrarlas a un borde se acomodan (mitades, cuartos o toda la pantalla)
//  · con el teclado: Ctrl+Alt + flechas, F (rellenar), C (centrar), R (volver), M (minimizar)
//  · Mission Control (F3) muestra todas las ventanas a la vez
//  · Vista rápida (barra espaciadora) sobre un archivo seleccionado
// =====================================================================

const CURVA_APPLE = "cubic-bezier(0.2, 0.85, 0.25, 1)";
const esMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const ATAJO = esMac ? "⌃⌥" : "Ctrl+Alt+";
let zSuperior = 30;
let cascada = 0;
let enMission = false;
const ventanas = new Map(); // id → elemento

const px = (m) => ({ left: `${m.left}px`, top: `${m.top}px`, width: `${m.width}px`, height: `${m.height}px` });
const marcoActual = (v) => ({ left: v.offsetLeft, top: v.offsetTop, width: v.offsetWidth, height: v.offsetHeight });
const ventanasVisibles = () => [...ventanas.values()].filter((x) => !x.classList.contains("minimizada"));
const ventanaActiva = () => $(".ventana.activa:not(.cerrando):not(.minimizando)");
const porEncima = (lista) => lista.sort((a, b) => b.style.zIndex - a.style.zIndex)[0];

function alFrente(v) {
  if (v.classList.contains("minimizada") || v.classList.contains("minimizando")) return restaurar(v);
  document.body.classList.remove("escritorio-activo");
  v.style.zIndex = ++zSuperior;
  $$(".ventana").forEach((x) => x.classList.toggle("activa", x === v));
  actualizarDock();
}

// Rectángulo en pantalla de un elemento visible (o null si está oculto)
function rectVisible(el) {
  if (!el?.isConnected) return null;
  const r = el.getBoundingClientRect();
  return r.width > 2 && r.height > 2 ? r : null;
}
const anclaDe = (origen) => rectVisible(origen?.querySelector?.(".icono-img, .dock-icono") || origen);

// Zoom entre un elemento y un rectángulo de la pantalla (el ícono, el dock…)
function transformHacia(el, rect) {
  const r = el.getBoundingClientRect();
  const s = Math.max(rect.width / r.width, rect.height / r.height, 0.03);
  const dx = rect.left + rect.width / 2 - (r.left + r.width / 2);
  const dy = rect.top + rect.height / 2 - (r.top + r.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${s})`;
}
function zoomDesde(el, rect, duracion = 380) {
  return el.animate([{ transform: transformHacia(el, rect), opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], { duration: duracion, easing: CURVA_APPLE });
}
function zoomHacia(el, rect, duracion = 320, easing = "cubic-bezier(0.45, 0, 0.75, 0.3)") {
  return el.animate([{ transform: "none", opacity: 1 }, { opacity: 0.95, offset: 0.65 }, { transform: transformHacia(el, rect), opacity: 0 }], { duration: duracion, easing, fill: "forwards" });
}

function abrirVentana({ id, titulo, contenido, ancho = 620, alto = 460, clase = "", origen = null, alCerrar = null, extra = null, controles = "todos" }) {
  if (enMission) salirMission();
  const previa = ventanas.get(id);
  if (previa) {
    alFrente(previa);
    return previa;
  }
  const semaforo = crear("span", { className: "semaforo" }, [
    crear("button", { type: "button", className: "luz roja", "aria-label": "Cerrar" }),
    crear("button", { type: "button", className: "luz amarilla", "aria-label": "Minimizar", disabled: controles === "cerrar" }),
    crear("button", { type: "button", className: "luz verde", "aria-label": "Rellenar la pantalla", disabled: controles === "cerrar" }),
  ]);
  const barra = crear("header", { className: "v-barra" }, [semaforo, crear("span", { className: "v-titulo", textContent: titulo }), extra || crear("span")]);
  const v = crear("section", { className: `ventana ${clase}`, tabIndex: -1, "aria-label": titulo || "Ventana", dataset: { id } }, [
    barra,
    crear("div", { className: "v-cuerpo" }, [contenido]),
  ]);

  // Posición en cascada, centrada y dentro de la pantalla
  const w = Math.min(ancho, innerWidth - 32);
  // En pantallas bajitas (celular de lado) la ventana usa casi toda la altura, entre la barra de menús y el dock
  const compacto = innerHeight < 500;
  const h = Math.min(alto, innerHeight - (compacto ? 92 : 140));
  cascada = (cascada + 1) % 6;
  const izquierda = Math.max(16, (innerWidth - w) / 2 - 90 + cascada * 30);
  // En cascada, pero sin que la parte de abajo quede detrás del dock
  const arriba = compacto ? 30 : Math.max(32, Math.min((innerHeight - h) / 2 - 60 + cascada * 24, innerHeight - h - 92));
  Object.assign(v.style, { width: `${w}px`, height: `${h}px`, left: `${Math.min(izquierda, innerWidth - w - 16)}px`, top: `${arriba}px` });

  $("#ventanas").append(v);
  ventanas.set(id, v);
  v.origen = origen;
  v.alCerrar = alCerrar;
  v.cerrar = () => cerrarVentana(v);
  alFrente(v);
  v.focus({ preventScroll: true });

  // Se abre con zoom desde el ícono que la abrió
  if (!movimientoReducido) {
    const desde = anclaDe(origen);
    if (desde) zoomDesde(v, desde);
    else v.animate([{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }], { duration: 240, easing: CURVA_APPLE });
  }

  const verde = $(".verde", semaforo);
  $(".roja", semaforo).addEventListener("click", v.cerrar);
  $(".amarilla", semaforo).addEventListener("click", () => minimizar(v));
  verde.addEventListener("click", (e) => acomodar(v, e.altKey ? "centrar" : v.dataset.acomodo === "rellenar" ? "restaurar" : "rellenar"));
  // Doble clic en la barra de título (o en la barra de herramientas): zoom, como en macOS
  [barra, ...$$(".finder-barra, .pv-barra", v)].forEach((asa) =>
    asa.addEventListener("dblclick", (e) => controles !== "cerrar" && !e.target.closest("button, input, a") && acomodar(v, v.dataset.acomodo === "rellenar" ? "restaurar" : "rellenar"))
  );
  v.addEventListener("pointerdown", () => !enMission && alFrente(v));
  // Con el dedo (celular o tableta) también se mueven, desde la barra de título y las de herramientas
  if (!conMouse) [barra, ...$$(".finder-barra, .pv-barra, .sitio-barra", v)].forEach((asa) => moverVentana(v, asa));
  if (conMouse) {
    if (controles !== "cerrar") paletaVerde(verde, v);
    // Se mueve desde la barra de título y desde las barras de herramientas
    [barra, ...$$(".finder-barra, .finder-lateral, .pv-barra, .pv-miniaturas, .pv-info", v)].forEach((asa) => moverVentana(v, asa));
    // Bordes y esquinas para cambiar el tamaño
    if (controles !== "cerrar") [["v-borde-der", "r", "0deg"], ["v-borde-izq", "l", "0deg"], ["v-borde-inf", "b", "90deg"], ["v-esquina", "rb", "45deg"], ["v-esquina-izq", "lb", "-45deg"]].forEach(([nombre, lados, giro]) => {
      const asa = crear("span", { className: `v-asa ${nombre}`, "aria-hidden": "true", dataset: { giro } });
      v.append(asa);
      redimensionar(v, asa, lados);
    });
  }
  return v;
}

function cerrarVentana(v) {
  if (v.classList.contains("cerrando")) return;
  v.animMin?.cancel();
  v.alCerrar?.();
  v.classList.add("cerrando");
  v.classList.remove("activa");
  ventanas.delete(v.dataset.id);
  quitarMiniatura(v);
  // La siguiente ventana pasa al frente enseguida (así Escape puede cerrar varias seguidas)
  const siguiente = porEncima(ventanasVisibles());
  if (siguiente) alFrente(siguiente);
  actualizarDock();
  if (movimientoReducido || v.classList.contains("minimizada")) return v.remove();
  const hacia = anclaDe(v.origen);
  const anim = hacia
    ? zoomHacia(v, hacia, 300)
    : v.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(0.95)" }], { duration: 180, easing: "ease-in", fill: "forwards" });
  anim.finished.then(() => v.remove(), () => v.remove());
}

// Minimizar: la ventana se encoge hacia su miniatura en el dock
function minimizar(v) {
  if (!v || enMission || v.classList.contains("minimizada") || v.classList.contains("minimizando") || v.classList.contains("cerrando")) return;
  cerrarPaleta();
  const mini = agregarMiniatura(v);
  const terminar = () => {
    v.classList.add("minimizada");
    v.classList.remove("activa", "minimizando");
    const siguiente = porEncima(ventanasVisibles());
    if (siguiente) alFrente(siguiente);
    else actualizarDock();
  };
  if (movimientoReducido) return terminar();
  v.classList.add("minimizando");
  const anim = zoomHacia(v, dockLupa.rectFinal(mini), 480, "cubic-bezier(0.55, 0, 0.35, 1)");
  v.animMin = anim;
  anim.finished.then(
    () => {
      v.animMin = null;
      terminar();
      anim.cancel();
    },
    () => {
      v.animMin = null;
      v.classList.remove("minimizando");
    }
  );
}

function restaurar(v) {
  v.animMin?.cancel(); // si todavía se estaba minimizando, se queda
  const desde = anclaDe(v.mini);
  v.classList.remove("minimizada", "minimizando");
  quitarMiniatura(v);
  alFrente(v);
  if (!movimientoReducido && desde) zoomDesde(v, desde, 420);
}

function iconoDeVentana(v) {
  const fijos = { finder: "finder", seleccion: "fotos", sobre: "notas", servicios: "servicios", contacto: "mail", papelera: "papelera" };
  return fijos[v.dataset.id] || "fotos";
}

// Miniatura de la ventana minimizada, al lado de la papelera (como en macOS)
function agregarMiniatura(v) {
  const titulo = $(".v-titulo", v).textContent;
  const foto = $(".pv-foto img, .dia-escena img.visible, .imagen-sola img, .sm-foto img, .servicio-foto img", v)?.src;
  const mini = crear("button", { type: "button", className: "dock-item dock-mini", "aria-label": `Restaurar ${titulo}` }, [
    crear("span", { className: "dock-icono" }, [
      crear("span", { className: "mini-ventana" }, [
        crear("span", { className: "mini-barra" }, [crear("i"), crear("i"), crear("i")]),
        foto ? crear("img", { src: foto, alt: "" }) : crear("span", { className: "mini-titulo", textContent: titulo }),
      ]),
      crear("span", { className: "mini-insignia", innerHTML: svgIcono(iconoDeVentana(v)) }),
    ]),
    crear("span", { className: "dock-nombre", textContent: titulo }),
  ]);
  mini.addEventListener("click", () => restaurar(v));
  const papelera = $$("#dock > .dock-item").find((x) => x.dataset.ventana === "papelera");
  $("#dock").insertBefore(mini, papelera || null);
  v.mini = mini;
  dockLupa.entrar(mini);
  return mini;
}
function quitarMiniatura(v) {
  if (!v.mini) return;
  dockLupa.salir(v.mini);
  v.mini = null;
}

// ---------- Acomodar ventanas (mitades, cuartos, rellenar, centrar) ----------

function areaUtil() {
  const dock = $("#dock").getBoundingClientRect();
  const arriba = 32;
  const abajo = Math.min(innerHeight, dock.top) - 8;
  return { left: 8, top: arriba, width: innerWidth - 16, height: abajo - arriba };
}

function marcoPara(v, modo) {
  const a = areaUtil();
  const m = 4;
  const mw = a.width / 2 - m;
  const mh = a.height / 2 - m;
  const der = a.left + a.width / 2 + m;
  const abajo = a.top + a.height / 2 + m;
  const marcos = {
    izquierda: { left: a.left, top: a.top, width: mw, height: a.height },
    derecha: { left: der, top: a.top, width: mw, height: a.height },
    arriba: { left: a.left, top: a.top, width: a.width, height: mh },
    abajo: { left: a.left, top: abajo, width: a.width, height: mh },
    "sup-izq": { left: a.left, top: a.top, width: mw, height: mh },
    "sup-der": { left: der, top: a.top, width: mw, height: mh },
    "inf-izq": { left: a.left, top: abajo, width: mw, height: mh },
    "inf-der": { left: der, top: abajo, width: mw, height: mh },
    rellenar: a,
  };
  if (modo === "centrar") {
    const w = Math.min(v.offsetWidth, a.width);
    const h = Math.min(v.offsetHeight, a.height);
    return { left: a.left + (a.width - w) / 2, top: a.top + (a.height - h) / 2, width: w, height: h };
  }
  return marcos[modo];
}

function fijarMarco(v, m, animar = true) {
  if (animar && !movimientoReducido) {
    v.classList.add("acomodando");
    clearTimeout(v.tAcomodo);
    v.tAcomodo = setTimeout(() => v.classList.remove("acomodando"), 420);
  }
  Object.assign(v.style, px(m));
}

function acomodar(v, modo) {
  if (!v || enMission || esCelular() || v.classList.contains("cerrando")) return;
  if (v.classList.contains("minimizada")) restaurar(v);
  else alFrente(v);
  if (modo === "restaurar" || modo === "centrar") {
    if (modo === "restaurar" && v.marcoPrevio) fijarMarco(v, v.marcoPrevio);
    if (modo === "centrar") fijarMarco(v, marcoPara(v, "centrar"));
    v.marcoPrevio = null;
    delete v.dataset.acomodo;
    return;
  }
  if (!v.dataset.acomodo) v.marcoPrevio = marcoActual(v);
  v.dataset.acomodo = modo;
  fijarMarco(v, marcoPara(v, modo));
}

// Si cambia el tamaño de la pantalla, las ventanas acomodadas siguen acomodadas
addEventListener("resize", () => ventanas.forEach((v) => v.dataset.acomodo && fijarMarco(v, marcoPara(v, v.dataset.acomodo), false)));

// Marco gris que muestra dónde quedará la ventana al soltarla en un borde
function mostrarGuia(v, m) {
  let g = $("#guia-acomodo");
  if (!g) {
    g = crear("div", { className: "guia-acomodo", id: "guia-acomodo", "aria-hidden": "true" });
    $("#ventanas").append(g);
  }
  if (!m) return g.classList.remove("visible");
  if (!g.classList.contains("visible")) {
    g.style.transition = "none";
    Object.assign(g.style, px(marcoActual(v)));
    void g.offsetWidth;
    g.style.transition = "";
    g.classList.add("visible");
  }
  g.style.zIndex = Number(v.style.zIndex) - 1;
  Object.assign(g.style, px(m));
}

function modoBorde(x, y) {
  const esquina = 56;
  if (y <= 25) return x <= esquina ? "sup-izq" : x >= innerWidth - esquina ? "sup-der" : "rellenar";
  if (x <= 2) return y >= innerHeight - esquina * 2 ? "inf-izq" : y <= 24 + esquina ? "sup-izq" : "izquierda";
  if (x >= innerWidth - 3) return y >= innerHeight - esquina * 2 ? "inf-der" : y <= 24 + esquina ? "sup-der" : "derecha";
  return null;
}

// Mover la ventana con el mouse (y acomodarla si se suelta en un borde)
function moverVentana(v, asa) {
  asa.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || enMission || esCelular() || e.target.closest("button, a, input, select, textarea, .v-asa")) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let inicio = marcoActual(v);
    let movido = false;
    let modo = null;
    asa.setPointerCapture(e.pointerId);
    const alMover = (ev) => {
      const dx = ev.clientX - x0;
      const dy = ev.clientY - y0;
      if (!movido) {
        if (Math.hypot(dx, dy) < 3) return;
        movido = true;
        cerrarPaleta();
        v.classList.add("moviendo");
        zSuperior += 2;
        v.style.zIndex = zSuperior;
        // Al despegarla de un borde vuelve a su tamaño anterior, bajo el cursor
        if (v.dataset.acomodo && v.marcoPrevio) {
          const p = v.marcoPrevio;
          const proporcion = (x0 - inicio.left) / inicio.width;
          inicio = { left: x0 - proporcion * p.width, top: inicio.top, width: p.width, height: p.height };
          Object.assign(v.style, { width: `${p.width}px`, height: `${p.height}px` });
          v.marcoPrevio = null;
          delete v.dataset.acomodo;
        }
      }
      v.style.left = `${Math.min(innerWidth - 80, Math.max(80 - inicio.width, inicio.left + dx))}px`;
      v.style.top = `${Math.min(innerHeight - 60, Math.max(24, inicio.top + dy))}px`;
      modo = modoBorde(ev.clientX, ev.clientY);
      mostrarGuia(v, modo ? marcoPara(v, modo) : null);
    };
    const soltar = () => {
      asa.removeEventListener("pointermove", alMover);
      asa.removeEventListener("pointerup", soltar);
      asa.removeEventListener("lostpointercapture", soltar);
      v.classList.remove("moviendo");
      mostrarGuia(v, null);
      if (movido && modo) acomodar(v, modo);
      modo = null;
    };
    asa.addEventListener("pointermove", alMover);
    asa.addEventListener("pointerup", soltar);
    asa.addEventListener("lostpointercapture", soltar);
  });
}

// Cambiar el tamaño desde los bordes y las esquinas
function redimensionar(v, asa, lados) {
  asa.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || enMission) return;
    asa.setPointerCapture(e.pointerId);
    const x0 = e.clientX;
    const y0 = e.clientY;
    const ini = marcoActual(v);
    v.classList.add("moviendo");
    const mover = (ev) => {
      const dx = ev.clientX - x0;
      const dy = ev.clientY - y0;
      if (lados.includes("r")) v.style.width = `${Math.max(320, ini.width + dx)}px`;
      if (lados.includes("b")) v.style.height = `${Math.max(220, ini.height + dy)}px`;
      if (lados.includes("l")) {
        const w = Math.max(320, ini.width - dx);
        v.style.width = `${w}px`;
        v.style.left = `${ini.left + ini.width - w}px`;
      }
    };
    const fin = () => {
      asa.removeEventListener("pointermove", mover);
      asa.removeEventListener("pointerup", fin);
      asa.removeEventListener("lostpointercapture", fin);
      v.classList.remove("moviendo");
      v.marcoPrevio = null;
      delete v.dataset.acomodo;
    };
    asa.addEventListener("pointermove", mover);
    asa.addEventListener("pointerup", fin);
    asa.addEventListener("lostpointercapture", fin);
  });
}

// Paleta del botón verde: al dejar el mouse encima aparecen las opciones para acomodar
function paletaVerde(boton, v) {
  let espera;
  boton.addEventListener("pointerenter", () => {
    espera = setTimeout(() => mostrarPaleta(boton, v), 550);
  });
  boton.addEventListener("pointerleave", () => clearTimeout(espera));
}
function mostrarPaleta(boton, v) {
  if (enMission || esCelular() || !v.isConnected) return;
  cerrarPaleta();
  const opciones = [
    ["izquierda", "Mitad izquierda"],
    ["derecha", "Mitad derecha"],
    ["rellenar", "Rellenar"],
    ["centrar", "Centrar"],
  ];
  const paleta = crear("div", { className: "paleta-verde", id: "paleta-verde", role: "menu" }, [
    crear("p", { textContent: "Mover y redimensionar" }),
    crear("div", {}, opciones.map(([modo, nombre]) => crear("button", { type: "button", className: `p-${modo}`, "aria-label": nombre, onclick: () => (cerrarPaleta(), acomodar(v, modo)) }))),
  ]);
  const etiqueta = $("p", paleta);
  $$("button", paleta).forEach((b) => {
    b.addEventListener("pointerenter", () => (etiqueta.textContent = b.getAttribute("aria-label")));
    b.addEventListener("pointerleave", () => (etiqueta.textContent = "Mover y redimensionar"));
  });
  document.body.append(paleta);
  const r = boton.getBoundingClientRect();
  paleta.style.left = `${Math.max(8, Math.min(r.left - 10, innerWidth - paleta.offsetWidth - 8))}px`;
  paleta.style.top = `${r.bottom + 8}px`;
  let salida;
  const quizas = () => (salida = setTimeout(cerrarPaleta, 350));
  paleta.addEventListener("pointerenter", () => clearTimeout(salida));
  paleta.addEventListener("pointerleave", quizas);
  boton.addEventListener("pointerleave", quizas, { once: true });
}
function cerrarPaleta() {
  $("#paleta-verde")?.remove();
}

// ---------- Mission Control: todas las ventanas a la vista ----------

function missionControl() {
  if (enMission) return salirMission();
  const lista = ventanasVisibles().filter((v) => !v.classList.contains("cerrando"));
  if (!lista.length || esCelular()) return aviso("No hay ventanas abiertas");
  enMission = true;
  cerrarMenus();
  cerrarPaleta();
  document.body.classList.add("mission");
  const capa = crear("div", { className: "mission-capa" });
  capa.addEventListener("click", () => salirMission());
  $("#ventanas").prepend(capa);
  const a = { left: 48, top: 76, width: innerWidth - 96, height: innerHeight - 76 - 140 };
  const n = lista.length;
  const columnas = Math.min(n, Math.max(1, Math.round(Math.sqrt((n * a.width) / a.height))));
  const filas = Math.ceil(n / columnas);
  const cw = a.width / columnas;
  const ch = a.height / filas;
  lista
    .sort((x, y) => x.offsetLeft - y.offsetLeft)
    .forEach((v, i) => {
      const r = v.getBoundingClientRect();
      const s = Math.min(1, (cw * 0.86) / r.width, (ch * 0.74) / r.height);
      const fila = Math.floor(i / columnas);
      const enFila = Math.min(columnas, n - fila * columnas); // la última fila queda centrada
      const cx = a.left + a.width / 2 + cw * ((i % columnas) - (enFila - 1) / 2);
      const cy = a.top + ch * (fila + 0.45);
      v.style.transition = "transform 0.5s cubic-bezier(0.2, 0.85, 0.25, 1), box-shadow 0.25s";
      v.style.transform = `translate(${cx - (r.left + r.width / 2)}px, ${cy - (r.top + r.height / 2)}px) scale(${s})`;
      const titulo = crear("span", { className: "mission-titulo", textContent: $(".v-titulo", v).textContent });
      Object.assign(titulo.style, { left: `${cx}px`, top: `${cy + (r.height * s) / 2 + 12}px` });
      $("#ventanas").append(titulo);
      v.clicMission = (e) => {
        e.preventDefault();
        e.stopPropagation();
        salirMission(v);
      };
      v.addEventListener("click", v.clicMission, true);
    });
}
function salirMission(elegida) {
  if (!enMission) return;
  enMission = false;
  document.body.classList.remove("mission");
  $$(".mission-capa, .mission-titulo").forEach((x) => x.remove());
  ventanas.forEach((v) => {
    if (v.clicMission) v.removeEventListener("click", v.clicMission, true);
    v.clicMission = null;
    if (!v.style.transform) return;
    v.style.transform = "";
    setTimeout(() => !enMission && (v.style.transition = ""), 520);
  });
  if (elegida) alFrente(elegida);
}

// ---------- Vista rápida (barra espaciadora), como Quick Look ----------

function quickLook(el) {
  cerrarQuickLook();
  const miniatura = el.querySelector(".icono-foto img");
  if (!miniatura) return el.abrir();
  const abrir = crear("button", { type: "button", className: "boton", textContent: "Abrir" });
  abrir.addEventListener("click", () => {
    cerrarQuickLook();
    el.abrir();
  });
  // Se abre al instante con la miniatura y cambia a la foto grande apenas se descarga.
  // El tamaño sale de la proporción de la foto, así no salta al cambiar.
  const foto = crear("img", { src: miniatura.currentSrc || miniatura.src, alt: el.getAttribute("aria-label") || "" });
  const proporcion = miniatura.naturalWidth / miniatura.naturalHeight || 1;
  const ancho = Math.min(900, innerWidth - 80, (innerHeight - 230) * proporcion);
  Object.assign(foto.style, { width: `${Math.round(ancho)}px`, height: `${Math.round(ancho / proporcion)}px` });
  if (el.imagen && !foto.src.endsWith(el.imagen)) {
    const grande = new Image();
    grande.onload = () => (foto.src = grande.src);
    grande.src = el.imagen;
  }
  const caja = crear("div", { className: "quicklook", id: "quicklook" }, [
    crear("figure", {}, [foto, crear("figcaption", {}, [crear("strong", { textContent: $(".icono-nombre", el).textContent }), abrir])]),
  ]);
  caja.addEventListener("click", (e) => e.target === caja && cerrarQuickLook());
  caja.origen = el;
  document.body.append(caja);
  const desde = anclaDe(el);
  if (desde && !movimientoReducido) zoomDesde($("figure", caja), desde, 380);
}
function cerrarQuickLook() {
  const caja = $("#quicklook");
  if (!caja) return false;
  caja.removeAttribute("id");
  const hacia = anclaDe(caja.origen);
  if (movimientoReducido || !hacia) {
    caja.remove();
    return true;
  }
  caja.classList.add("cerrando");
  zoomHacia($("figure", caja), hacia, 260).finished.then(() => caja.remove(), () => caja.remove());
  return true;
}

// Arrastre con el mouse (íconos del escritorio)
function arrastrar(asa, mover, el = asa) {
  asa.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".luz")) return;
    const inicio = { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    const x0 = e.clientX;
    const y0 = e.clientY;
    let movido = false;
    const alMover = (ev) => {
      const dx = ev.clientX - x0;
      const dy = ev.clientY - y0;
      if (!movido && Math.hypot(dx, dy) < 4) return;
      movido = true;
      el.classList.add("moviendo");
      mover(dx, dy, inicio);
    };
    const soltar = () => {
      removeEventListener("pointermove", alMover);
      removeEventListener("pointerup", soltar);
      el.classList.remove("moviendo");
      if (movido) {
        el.dataset.arrastrado = "1";
        setTimeout(() => delete el.dataset.arrastrado, 0);
      }
    };
    addEventListener("pointermove", alMover);
    addEventListener("pointerup", soltar);
  });
}

// ---------- Teclado ----------

document.addEventListener("keydown", (e) => {
  const enCampo = e.target.closest?.("input, textarea, select, [contenteditable]");
  if (e.key === "Escape") {
    cerrarPaleta();
    if (cerrarCentroControl() || cerrarQuickLook()) return;
    if (enMission) return salirMission();
    if (cerrarSpotlight() || cerrarMenus()) return;
    if (enCampo) return e.target.blur();
    return ventanaActiva()?.cerrar();
  }
  if (e.code === "Space" && !enCampo && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (cerrarQuickLook()) return e.preventDefault();
    const sel = $(".icono.seleccionado");
    if (sel && !enMission) {
      e.preventDefault();
      quickLook(sel);
    }
    return;
  }
  if (e.key === "F3" || (e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey && e.key === "ArrowUp" && !enCampo)) {
    e.preventDefault();
    return missionControl();
  }
  if (!e.ctrlKey || !e.altKey || e.metaKey || enCampo) return;
  const modo = { ArrowLeft: "izquierda", ArrowRight: "derecha", ArrowUp: "arriba", ArrowDown: "abajo", KeyF: "rellenar", KeyC: "centrar", KeyR: "restaurar", KeyM: "minimizar" }[e.code];
  if (!modo) return;
  e.preventDefault();
  const v = ventanaActiva();
  if (!v) return aviso("Primero abre una ventana");
  if (modo === "minimizar") minimizar(v);
  else acomodar(v, modo);
});
