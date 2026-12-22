// =====================================================================
//  Detalles de macOS
//  Ayudas emergentes (tooltips), atajos de teclado, reloj de la barra de menús,
//  sacudir el mouse para encontrar el cursor y abrir una ventana desde la dirección.
// =====================================================================

function tooltips() {
  if (!conMouse) return;
  const tip = crear("div", { className: "tooltip", "aria-hidden": "true" });
  document.body.append(tip);
  let espera;
  let actual = null;
  let x = 0;
  let y = 0;
  const ocultar = () => {
    clearTimeout(espera);
    tip.classList.remove("visible");
  };
  addEventListener(
    "pointermove",
    (e) => {
      x = e.clientX;
      y = e.clientY;
    },
    { passive: true }
  );
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest?.("[data-tip]");
    if (el === actual) return;
    actual = el;
    ocultar();
    if (!el) return;
    espera = setTimeout(() => {
      if (!el.isConnected || !el.dataset.tip) return;
      tip.textContent = el.dataset.tip;
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      tip.style.left = `${Math.max(6, Math.min(x + 6, innerWidth - w - 6))}px`;
      tip.style.top = `${y + 24 + h > innerHeight ? y - h - 10 : y + 24}px`;
      tip.classList.add("visible");
    }, 650);
  });
  addEventListener(
    "pointerdown",
    () => {
      ocultar();
      actual = null;
    },
    true
  );
  addEventListener("scroll", ocultar, true);
}

function abrirAtajos(origen) {
  const mod = esMac ? ["⌃", "⌥"] : ["Ctrl", "Alt"];
  const filas = [
    ["Buscar en el portafolio", [esMac ? "⌘" : "Ctrl", "K"]],
    ["Vista rápida del archivo seleccionado", ["Espacio"]],
    ["Mission Control", ["F3"]],
    ["Mitad izquierda o derecha", [...mod, "←", "→"]],
    ["Mitad de arriba o de abajo", [...mod, "↑", "↓"]],
    ["Rellenar la pantalla", [...mod, "F"]],
    ["Centrar la ventana", [...mod, "C"]],
    ["Volver al tamaño anterior", [...mod, "R"]],
    ["Minimizar", [...mod, "M"]],
    ["Cerrar la ventana", ["Esc"]],
    ["Foto anterior o siguiente", ["←", "→"]],
  ];
  abrirVentana({
    id: "atajos",
    titulo: "Atajos de teclado",
    origen,
    ancho: 470,
    alto: 470,
    clase: "ventana-atajos",
    contenido: crear("div", { className: "atajos" }, [crear("dl", {}, filas.flatMap(([accion, teclas]) => [crear("dt", { textContent: accion }), crear("dd", {}, teclas.map((t) => crear("kbd", { textContent: t })))]))]),
  });
}

function reloj() {
  const sinPunto = (t) => t.replace(".", "");
  const dia = new Intl.DateTimeFormat("es", { weekday: "short" });
  const mes = new Intl.DateTimeFormat("es", { month: "short" });
  const hora = new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit" });
  const pintar = () => {
    const d = new Date();
    $("#reloj").textContent = esCelular() ? hora.format(d) : `${sinPunto(dia.format(d))} ${d.getDate()} ${sinPunto(mes.format(d))}  ${hora.format(d)}`;
  };
  // Cambia justo en el minuto, como el reloj de macOS
  cadaMinuto(pintar);
  addEventListener("resize", pintar);
}

// Abre una ventana si la dirección lo pide (p. ej. index.html#contacto)
function abrirDesdeDireccion() {
  const destino = decodeURIComponent(location.hash.slice(1));
  if (!destino) return false;
  const mapa = { "sobre-mi": abrirSobre, servicios: abrirServicios, contacto: abrirContacto, seleccion: abrirSeleccion, acerca: abrirAcercaDe };
  const cat = categorias().find((c) => slug(c) === destino);
  if (cat) abrirFinder(cat);
  else if (mapa[destino]) mapa[destino]();
  else return false;
  return true;
}

// El cursor es el de macOS (definido en estilos.css). Como en macOS,
// si sacudes el mouse el cursor se agranda un momento para encontrarlo.
function sacudirParaEncontrar() {
  if (!conMouse || movimientoReducido) return;
  let ultimaX = 0;
  let ultimoDx = 0;
  let giros = [];
  let espera;
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const dx = e.clientX - ultimaX;
      ultimaX = e.clientX;
      if (Math.abs(dx) > 14 && Math.sign(dx) !== Math.sign(ultimoDx)) {
        const ahora = performance.now();
        giros = giros.filter((t) => ahora - t < 650).concat(ahora);
        if (giros.length >= 5) {
          document.documentElement.classList.add("cursor-grande");
          clearTimeout(espera);
          espera = setTimeout(() => document.documentElement.classList.remove("cursor-grande"), 1000);
        }
      }
      if (Math.abs(dx) > 2) ultimoDx = dx;
    },
    { passive: true }
  );
}
