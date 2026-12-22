// =====================================================================
//  Arranque y pantalla de bloqueo
//
//  La primera vez que alguien abre el portafolio:
//   1. Encendido: tu logo se ilumina sobre negro, con una barra de progreso.
//   2. Se abre el diafragma de una cámara y deja ver la pantalla de bloqueo.
//   3. Pantalla de bloqueo: tu fondo de pantalla (el reel) desenfocado,
//      la hora en vidrio, tu foto y "Entrar".
//   4. Al entrar, el fondo se enfoca, baja la barra de menús, sube el dock
//      y los archivos aparecen como una onda que sale desde tu nombre.
//  Si recargas en la misma visita, el Mac "despierta": solo la pantalla de bloqueo.
// =====================================================================

const HOJAS_DIAFRAGMA = 7;

// El diafragma: hojas de metal que giran y se abren desde el centro, como en un lente.
// Cada hoja es un rectángulo cuyo borde interior toca el agujero (un heptágono).
function crearDiafragma() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "diafragma");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `<defs>
    <linearGradient id="dia-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a4a54"/><stop offset="0.02" stop-color="#26262d"/>
      <stop offset="0.3" stop-color="#141418"/><stop offset="1" stop-color="#060608"/>
    </linearGradient>
    <radialGradient id="dia-sombra" cx="50%" cy="50%" r="50%">
      <stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/>
    </radialGradient>
  </defs>`;
  const hojas = Array.from({ length: HOJAS_DIAFRAGMA }, () => {
    const g = document.createElementNS(ns, "g");
    g.innerHTML = '<rect class="hoja" fill="url(#dia-metal)"/><line class="filo" x1="0" y1="0" y2="0"/>';
    return g;
  });
  // Cada hoja queda por encima de la siguiente, así los bordes forman la espiral del lente
  svg.append(...[...hojas].reverse());
  const sombra = document.createElementNS(ns, "rect");
  sombra.setAttribute("fill", "url(#dia-sombra)");
  svg.append(sombra);

  // abierto: 0 = cerrado del todo, 1 = abierto más allá de las esquinas de la pantalla
  const poner = (abierto) => {
    const w = innerWidth;
    const h = innerHeight;
    const radio = Math.hypot(w, h) / 2 + 2;
    const largo = radio * 2.4;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    sombra.setAttribute("width", w);
    sombra.setAttribute("height", h);
    const r = radio * abierto;
    const mitad = r * Math.tan(Math.PI / HOJAS_DIAFRAGMA);
    const giro = -1.05 + abierto * 0.95; // las hojas giran mientras se abren
    hojas.forEach((g, i) => {
      const a = giro + (i * 2 * Math.PI) / HOJAS_DIAFRAGMA;
      const nx = Math.cos(a);
      const ny = Math.sin(a);
      // Esquina de la hoja: un vértice del agujero. Desde ahí la hoja sigue el borde (t) y crece hacia afuera (n).
      const x = w / 2 + nx * r + ny * mitad;
      const y = h / 2 + ny * r - nx * mitad;
      g.setAttribute("transform", `matrix(${-ny} ${nx} ${nx} ${ny} ${x} ${y})`);
      const rect = g.firstChild;
      rect.setAttribute("width", largo);
      rect.setAttribute("height", radio * 1.7);
      g.lastChild.setAttribute("x2", largo);
    });
  };
  return { svg, poner };
}

function iniciarSesion(alEntrar) {
  const cuerpo = document.body;
  const interfaz = ["#menubar", "#escritorio", "#dock", "#ios"].map((s) => $(s)).filter(Boolean);
  cuerpo.classList.add("bloqueado");
  interfaz.forEach((el) => (el.inert = true));

  let yaEntro = false;
  try {
    yaEntro = sessionStorage.getItem("sesion-iniciada") === "1";
  } catch {}
  const conArranque = !yaEntro && !movimientoReducido;

  // ---------- Pantalla de bloqueo ----------
  const fecha = crear("p", { className: "bloqueo-fecha" });
  const hora = crear("p", { className: "bloqueo-hora" });
  const formatoFecha = new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" });
  const formatoHora = new Intl.DateTimeFormat("es", { hour: "numeric", minute: "2-digit" });
  const detenerReloj = cadaMinuto(() => {
    const d = new Date();
    fecha.textContent = formatoFecha.format(d);
    hora.textContent = formatoHora.format(d);
  });
  const entrar = crear("button", { type: "button", className: "bloqueo-entrar", "aria-label": `Entrar al portafolio de ${DATOS.nombre}` }, [
    crear("span", { textContent: "Entrar" }),
    crear("span", { className: "bloqueo-flecha", innerHTML: CHEVRON_DER }),
  ]);
  const bloqueo = crear("div", { className: "bloqueo" }, [
    crear("div", { className: "bloqueo-reloj" }, [fecha, hora]),
    crear("div", { className: "bloqueo-usuario" }, [
      crear("div", { className: "bloqueo-foto" }, [imagenMini(DATOS.hero.foto, { loading: "eager" })]),
      crear("p", { className: "bloqueo-nombre", textContent: DATOS.nombre }),
      crear("p", { className: "bloqueo-rol", textContent: DATOS.rol }),
      entrar,
      crear("p", { className: "bloqueo-pista", textContent: conMouse ? "Haz clic o presiona cualquier tecla" : "Toca para entrar" }),
    ]),
  ]);

  // ---------- Encendido: logo y barra de progreso ----------
  const arranque = crear("div", { className: "arranque" }, [
    crear("span", { className: "arranque-logo", innerHTML: svgIcono("logo") }),
    crear("span", { className: "arranque-barra" }, [crear("i")]),
  ]);
  const diafragma = conArranque ? crearDiafragma() : null;

  const capa = crear("div", { className: `sesion${conArranque ? "" : " despertar"}`, id: "sesion", role: "dialog", "aria-modal": "true", "aria-label": "Pantalla de bloqueo" }, [
    bloqueo,
    ...(conArranque ? [diafragma.svg, arranque] : []),
  ]);
  cuerpo.append(capa);

  let fase = conArranque ? "arranque" : "bloqueo";
  const mostrarBloqueo = () => {
    bloqueo.classList.add("visible");
    setTimeout(() => entrar.focus({ preventScroll: true }), 350);
  };

  // 2. El diafragma aparece cerrado y se abre girando
  let esperaArranque;
  const abrirDiafragma = async () => {
    if (fase !== "arranque") return;
    fase = "diafragma";
    clearTimeout(esperaArranque);
    diafragma.poner(0);
    arranque.classList.add("fuera");
    diafragma.svg.classList.add("visible");
    await new Promise((r) => setTimeout(r, 300));
    let mostrado = false;
    await animar(
      1150,
      (p) => {
        diafragma.poner(p);
        // La hora y tu foto llegan justo cuando el diafragma termina de abrirse
        if (!mostrado && p > 0.42) {
          mostrado = true;
          mostrarBloqueo();
        }
      },
      suaveEntradaSalida
    );
    diafragma.svg.remove();
    arranque.remove();
    fase = "bloqueo";
  };

  // 3. El fondo se mueve un poquito con el mouse (y la hora de vidrio refleja la luz)
  let cuadro = 0;
  const paralaje = (e) => {
    if (cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      cuerpo.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
      cuerpo.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
    });
  };
  if (conMouse && !movimientoReducido) addEventListener("pointermove", paralaje, { passive: true });

  // 4. Entrar: aparece la rueda de carga y el escritorio se enfoca
  const salir = () => {
    if (fase === "arranque") return abrirDiafragma();
    if (fase !== "bloqueo") return;
    fase = "entrando";
    entrar.classList.add("cargando");
    setTimeout(
      () => {
        removeEventListener("keydown", tecla, true);
        removeEventListener("pointermove", paralaje);
        detenerReloj();
        try {
          sessionStorage.setItem("sesion-iniciada", "1");
        } catch {}
        capa.classList.add("saliendo");
        cuerpo.classList.remove("bloqueado");
        cuerpo.classList.add("entrando");
        cuerpo.style.removeProperty("--px");
        cuerpo.style.removeProperty("--py");
        interfaz.forEach((el) => (el.inert = false));
        alEntrar();
        setTimeout(() => capa.remove(), movimientoReducido ? 0 : 800);
        setTimeout(() => cuerpo.classList.remove("entrando"), movimientoReducido ? 0 : 2600);
      },
      movimientoReducido ? 0 : 520
    );
  };

  // Mientras está bloqueado, cualquier tecla sirve para entrar
  // (los atajos del navegador, como recargar, siguen funcionando)
  const tecla = (e) => {
    e.stopPropagation();
    if (e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key) || ["Shift", "Control", "Alt", "Meta", "CapsLock"].includes(e.key)) return;
    e.preventDefault();
    if (e.key !== "Tab") salir();
  };
  addEventListener("keydown", tecla, true);
  capa.addEventListener("click", salir);

  if (conArranque) {
    // 1. El logo se enciende y la barra se llena; luego se abre el diafragma
    diafragma.poner(0);
    esperaArranque = setTimeout(abrirDiafragma, 1900);
  } else {
    mostrarBloqueo();
  }
}
