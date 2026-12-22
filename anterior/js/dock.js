// =====================================================================
//  Dock
// =====================================================================

const DOCK = [
  { nombre: "Proyectos", icono: "finder", abrir: (o) => abrirFinder(null, o), ventana: "finder" },
  { nombre: "Selección", icono: "fotos", abrir: abrirSeleccion, ventana: "seleccion" },
  { nombre: "Photoshop · Fotografía", icono: "photoshop", abrir: (o) => abrirFinder("Fotografía", o), lanza: "finder", movil: false },
  { nombre: "Illustrator · Diseño gráfico", icono: "illustrator", abrir: (o) => abrirFinder("Diseño gráfico", o), lanza: "finder", movil: false },
  { nombre: "DaVinci Resolve · Video", icono: "davinci", abrir: (o) => abrirFinder("Video", o), lanza: "finder", movil: false },
  { nombre: "Diseño web", icono: "web", abrir: (o) => abrirFinder("Diseño web", o), lanza: "finder", movil: false },
  { nombre: "Sobre mí", icono: "notas", abrir: abrirSobre, ventana: "sobre" },
  { nombre: "Servicios", icono: "servicios", abrir: abrirServicios, ventana: "servicios", movil: false },
  { nombre: "Contacto", icono: "mail", abrir: (o) => abrirContacto(o), ventana: "contacto" },
  "separador",
  { nombre: "WhatsApp", icono: "whatsapp-app", enlace: () => red("WhatsApp")?.url },
  { nombre: "Instagram", icono: "instagram", enlace: () => red("Instagram")?.url, movil: false },
  "separador",
  { nombre: "Papelera", icono: "papelera", abrir: abrirPapelera, ventana: "papelera", movil: false },
];

function construirDock() {
  const dock = $("#dock");
  DOCK.forEach((d) => {
    if (d === "separador") return dock.append(crear("span", { className: "dock-separador", "aria-hidden": "true" }));
    const url = d.enlace?.();
    if (d.enlace && !url) return;
    const contenido = [
      crear("span", { className: "dock-icono", innerHTML: svgIcono(d.icono) }),
      crear("span", { className: "dock-nombre", textContent: d.nombre }),
      crear("span", { className: "dock-punto", "aria-hidden": "true" }),
    ];
    const el = url
      ? crear("a", { className: `dock-item${d.movil === false ? " solo-escritorio" : ""}`, href: url, target: "_blank", rel: "noopener", "aria-label": d.nombre }, contenido)
      : crear("button", { type: "button", className: `dock-item${d.movil === false ? " solo-escritorio" : ""}`, "aria-label": d.nombre, dataset: { ventana: d.ventana } }, contenido);
    if (!url) {
      el.addEventListener("click", () => {
        // Rebota solo al "abrir la app" (si su ventana no estaba abierta), como en macOS
        if (!ventanas.has(d.ventana || d.lanza) && !movimientoReducido) {
          el.classList.remove("rebote");
          void el.offsetWidth;
          el.classList.add("rebote");
        }
        d.abrir(el);
      });
    }
    dock.append(el);
  });
  dockLupa.iniciar(dock);
}

// Lupa del dock, como en macOS: los íconos cercanos al cursor crecen con una curva suave,
// empujan a los vecinos y el ícono que está bajo el cursor se queda bajo el cursor.
// También anima lo que entra o sale del dock (las ventanas minimizadas).
const dockLupa = (() => {
  const BASE = 56; // tamaño normal de los íconos (el dibujo ocupa ~82%, como en macOS)
  const MAX = 74; // tamaño del ícono justo bajo el cursor (lupa moderada)
  const ALCANCE = 150; // hasta qué distancia (px) crecen los vecinos
  const GAP = 2;
  const SEP = 9;
  const estado = new WeakMap();
  let dock = null;
  let pad = { l: 10, r: 10, b: 8 };
  let activo = false;
  let cursorX = 0;
  let uCursor = -1e5;
  let corriendo = false;
  let ultimo = 0;

  // La ampliación se puede apagar con clic derecho en el dock (se recuerda)
  let ampliacion = true;
  try {
    ampliacion = localStorage.getItem("ampliacion") !== "0";
  } catch {}
  const habilitado = () => Boolean(dock) && ampliacion && conMouse && !movimientoReducido && !esCelular();
  function alternar() {
    ampliacion = !ampliacion;
    try {
      localStorage.setItem("ampliacion", ampliacion ? "1" : "0");
    } catch {}
    activo = false;
    medir();
  }
  const esSeparador = (el) => el.classList.contains("dock-separador");
  const campana = (d) => (d >= ALCANCE ? 0 : (1 + Math.cos((Math.PI * d) / ALCANCE)) / 2);
  const datos = (el) => {
    let d = estado.get(el);
    if (!d) estado.set(el, (d = { p: 1, pObj: 1, s: 1 }));
    return d;
  };
  const elementos = () => [...dock.children].filter((el) => (el.classList.contains("dock-item") || esSeparador(el)) && el.offsetParent !== null);

  // Dónde queda cada elemento con el dock en reposo (sin lupa)
  function geometria(objetivo = false) {
    const els = elementos();
    let x = pad.l;
    const centros = els.map((el) => {
      const d = datos(el);
      const ancho = ((esSeparador(el) ? SEP : BASE) + GAP) * (objetivo ? d.pObj : d.p);
      x += ancho;
      return x - ancho / 2;
    });
    return { els, centros, ancho: x + pad.r };
  }

  function aplicar(dt) {
    const { els, centros, ancho } = geometria();
    const centroX = document.documentElement.clientWidth / 2;
    if (activo) uCursor = cursorX - (centroX - ancho / 2);
    const kS = 1 - Math.exp(-dt / (activo ? 0.05 : 0.11));
    const kP = 1 - Math.exp(-dt / 0.1);
    let quieto = true;
    let x = pad.l;
    let xm = pad.l;
    let lm = uCursor < pad.l ? uCursor : null;
    els.forEach((el, i) => {
      const d = datos(el);
      const sep = esSeparador(el);
      const sObj = activo && !sep ? 1 + (MAX / BASE - 1) * campana(Math.abs(uCursor - centros[i])) : 1;
      d.s += (sObj - d.s) * kS;
      d.p += (d.pObj - d.p) * kP;
      if (Math.abs(sObj - d.s) < 0.002) d.s = sObj;
      else quieto = false;
      if (Math.abs(d.pObj - d.p) < 0.004) d.p = d.pObj;
      else quieto = false;
      const reposo = ((sep ? SEP : BASE) + GAP) * d.p;
      const w = sep ? d.p : BASE * d.s * d.p;
      const margen = (((sep ? SEP - 1 : 0) + GAP) * d.p) / 2;
      const mag = w + margen * 2;
      el.style.width = `${w}px`;
      if (!sep) el.style.height = `${BASE * d.s * d.p}px`;
      el.style.marginLeft = `${margen}px`;
      el.style.marginRight = `${margen}px`;
      el.style.opacity = d.p < 0.999 ? d.p.toFixed(3) : "";
      // Punto del dock agrandado que queda bajo el cursor
      if (lm === null && uCursor <= x + reposo) lm = xm + (uCursor - x) * (mag / (reposo || 1));
      x += reposo;
      xm += mag;
    });
    if (lm === null) lm = xm + (uCursor - x);
    const desplazar = uCursor - lm + (xm - x) / 2;
    dock.style.translate = Math.abs(desplazar) < 0.05 ? "" : `calc(-50% + ${desplazar.toFixed(2)}px) 0`;
    els.forEach((el) => {
      const d = datos(el);
      if (d.pObj === 0 && d.p === 0) el.remove();
    });
    return quieto;
  }

  function cuadro(t) {
    const dt = ultimo ? Math.min(0.05, (t - ultimo) / 1000) : 1 / 60;
    ultimo = t;
    if (!habilitado() || aplicar(dt)) {
      corriendo = false;
      ultimo = 0;
      return;
    }
    requestAnimationFrame(cuadro);
  }
  function arrancar() {
    if (corriendo || !habilitado()) return;
    corriendo = true;
    requestAnimationFrame(cuadro);
  }

  function medir() {
    if (!dock) return;
    const lupa = habilitado();
    dock.classList.toggle("lupa", lupa);
    if (!lupa) {
      dock.style.translate = "";
      [...dock.children].forEach((el) => ["width", "height", "marginLeft", "marginRight", "opacity"].forEach((p) => (el.style[p] = "")));
      return;
    }
    const cs = getComputedStyle(dock);
    pad = {
      l: parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth),
      r: parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth),
      b: parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth),
    };
    aplicar(1);
  }

  function iniciar(el) {
    dock = el;
    medir();
    addEventListener("resize", medir);
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !habilitado()) return;
        const r = dock.getBoundingClientRect();
        const extra = activo ? MAX - BASE + 16 : 0;
        const dentro = e.clientX >= r.left - 2 && e.clientX <= r.right + 2 && e.clientY >= r.top - extra && e.clientY <= innerHeight;
        if (!dentro && !activo) return;
        activo = dentro;
        cursorX = e.clientX;
        arrancar();
      },
      { passive: true }
    );
    document.documentElement.addEventListener("mouseleave", () => {
      activo = false;
      arrancar();
    });
  }

  // Lo que entra o sale del dock (miniaturas de ventanas minimizadas) crece o se encoge
  function entrar(el) {
    if (!habilitado()) return;
    Object.assign(datos(el), { p: 0, pObj: 1, s: 1 });
    Object.assign(el.style, { width: "0px", height: "0px", opacity: "0", marginLeft: "0px", marginRight: "0px" });
    arrancar();
  }
  function salir(el) {
    if (!habilitado()) return el.remove();
    datos(el).pObj = 0;
    arrancar();
  }
  // Dónde quedará un elemento cuando el dock termine de acomodarse
  function rectFinal(el) {
    if (!habilitado()) return el.getBoundingClientRect();
    const { els, centros, ancho } = geometria(true);
    const i = els.indexOf(el);
    if (i < 0) return el.getBoundingClientRect();
    const izquierda = document.documentElement.clientWidth / 2 - ancho / 2;
    const abajo = dock.getBoundingClientRect().bottom - pad.b;
    return new DOMRect(izquierda + centros[i] - BASE / 2, abajo - BASE, BASE, BASE);
  }
  return { iniciar, entrar, salir, rectFinal, medir, alternar, conAmpliacion: () => ampliacion };
})();

function actualizarDock() {
  $$(".dock-item[data-ventana]").forEach((it) => it.classList.toggle("abierta", ventanas.has(it.dataset.ventana)));
  actualizarMenuVentana();
}
