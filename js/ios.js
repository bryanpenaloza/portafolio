// =====================================================================
//  Celular: pantalla de inicio con la distribución del iPhone y el aspecto de Mac
//  Cuadrícula de 4 columnas como el iPhone, con widgets (tus fotos destacadas y tus videos), "Buscar" y el dock,
//  pero con la barra de menús, las carpetas azules, los documentos y las ventanas de Mac.
//  El botón rojo cierra la ventana; deslizar hacia arriba desde la barrita de abajo también. En el computador nada de esto se ve (ver estilos.css, parte 11).
// =====================================================================

// Las apps de la pantalla de inicio. icono: nombre de iconos.js
const APPS_IOS = {
  carpetas: [
    { nombre: "Fotografía", icono: "carpeta", mac: true, abrir: (o) => abrirFinder("Fotografía", o) },
    { nombre: "Video", icono: "carpeta", mac: true, abrir: (o) => abrirFinder("Video", o) },
    { nombre: "Diseño", icono: "carpeta", mac: true, abrir: (o) => abrirFinder("Diseño gráfico", o) },
    { nombre: "Web", icono: "carpeta", mac: true, abrir: (o) => abrirFinder("Diseño web", o) },
  ],
  // Lo tuyo: quién eres, qué haces y cómo escribirte
  tuyo: [
    { nombre: "Sobre mí", icono: "doc-sobre", mac: true, abrir: abrirSobre },
    { nombre: "Servicios", icono: "doc-servicios", mac: true, abrir: abrirServicios },
    { nombre: "Contacto", icono: "mail", abrir: (o) => abrirContacto(o) },
    { nombre: "Acerca de", icono: "acerca", abrir: abrirAcercaDe },
  ],
  // Tus redes
  redes: [
    { nombre: "Instagram", icono: "instagram", enlace: () => red("Instagram")?.url },
    { nombre: "TikTok", icono: "tiktok", enlace: () => red("TikTok")?.url },
    { nombre: "Facebook", icono: "facebook", enlace: () => red("Facebook")?.url },
    { nombre: "WhatsApp", icono: "whatsapp-app", enlace: () => red("WhatsApp")?.url },
  ],
  // Dock como el de Mac: Finder, Fotos y la papelera
  dock: [
    { nombre: "Finder", icono: "finder", abrir: (o) => abrirFinder(null, o) },
    { nombre: "Fotos", icono: "fotos", abrir: abrirSeleccion },
    { nombre: "Papelera", icono: "papelera", mac: true, abrir: abrirPapelera },
  ],
};

// Ícono de "Acerca de": tu logo ✶ en un cuadro oscuro, como una app
ICONOS.acerca = `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="21" fill="#17131f"/><g transform="translate(22 22) scale(3.5)"><path d="M8 0l1.6 5.2L15 4 10.8 8 15 12l-5.4-1.2L8 16l-1.6-5.2L1 12l4.2-4L1 4l5.4 1.2z" fill="#c9b3ff"/></g></svg>`;

// Un ícono: las apps van en cuadro redondeado (squircle); las carpetas y documentos de Mac (mac: true)
// se ven tal cual, como en el escritorio
function appIOS({ nombre, icono, abrir, enlace, mac }, conNombre = true) {
  const url = enlace?.();
  if (enlace && !url) return null;
  const hijos = [crear("span", { className: `icono-img ios-icono${mac ? " ios-mac" : ""}`, innerHTML: svgIcono(icono) }), conNombre ? crear("span", { className: "ios-nombre", textContent: nombre }) : null];
  const el = url
    ? crear("a", { className: "ios-app", href: url, target: "_blank", rel: "noopener", "aria-label": nombre }, hijos)
    : crear("button", { type: "button", className: "ios-app", "aria-label": nombre }, hijos);
  if (!url) el.addEventListener("click", () => abrir(el));
  return el;
}

// Un widget que va pasando imágenes, con un leve acercamiento (efecto Ken Burns), como los de Fotos.
// elementos: [{ imagen, chip, titulo }]; alCambiar(i) avisa cuál se ve.
function widgetCarrusel({ clase, elementos, cada = 4200, grande = false, etiqueta = "", alTocar }) {
  const capas = [0, 1].map(() => crear("img", { alt: "", decoding: "async", draggable: false }));
  const chip = crear("span", { className: "ios-widget-etiqueta" });
  const titulo = crear("span", { className: "ios-widget-pie" });
  const widget = crear("button", { type: "button", className: `ios-widget ${clase}`, "aria-label": etiqueta }, [...capas, chip, titulo]);
  let actual = 0;
  const fuente = (x) => (grande ? x.imagen : mini(x.imagen));
  const mostrar = (i, primera = false) => {
    actual = (i + elementos.length) % elementos.length;
    const x = elementos[actual];
    const [visible, oculta] = capas[0].classList.contains("visible") ? capas : [capas[1], capas[0]];
    const poner = () => {
      oculta.classList.remove("acercar");
      void oculta.offsetWidth;
      oculta.classList.add("visible", "acercar");
      visible.classList.remove("visible");
      chip.replaceChildren(...(x.chip || []));
      chip.hidden = !x.chip;
      titulo.replaceChildren(...(x.titulo || []));
    };
    oculta.src = fuente(x);
    if (primera || oculta.complete) poner();
    else oculta.addEventListener("load", poner, { once: true });
    // La siguiente se va descargando
    new Image().src = fuente(elementos[(actual + 1) % elementos.length]);
  };
  widget.addEventListener("click", () => alTocar(elementos[actual], widget));
  if (elementos.length) mostrar(0, true);
  setInterval(() => {
    if (!document.hidden && elementos.length > 1 && esCelular() && !document.body.classList.contains("bloqueado")) mostrar(actual + 1);
  }, cada);
  return widget;
}

const desordenar = (lista) => lista.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

function construirIOS() {
  // Las fotos destacadas, en otro orden en cada visita. La primera es también el fondo del celular.
  const destacadas = desordenar(DATOS.seleccion?.fotos || []);

  // Widget grande "Destacados": tus fotos, con tu nombre y lo que haces. Tocarlo abre esa sesión.
  const widgetDestacados = widgetCarrusel({
    clase: "ios-widget-mediano",
    etiqueta: "Fotos destacadas",
    grande: true,
    elementos: destacadas.map((f) => ({
      imagen: f.imagen,
      chip: [f.tipo],
      titulo: [crear("strong", { textContent: DATOS.nombre }), crear("small", { textContent: "Fotografía · Video · Diseño" })],
      proyecto: proyectoPorTitulo(f.titulo),
      foto: f.imagen,
    })),
    alTocar: (x, origen) => {
      if (!x.proyecto) return abrirSeleccion(origen);
      abrirSesion(x.proyecto, origen, Math.max(0, fotosDe(x.proyecto.galeria).indexOf(x.foto)));
    },
  });

  // Widget pequeño "Videos": las portadas de tus videos con su duración. Tocarlo abre ese video.
  const videos = DATOS.proyectos.lista.filter((p) => p.videos?.length);
  const deMarca = videos.filter((p) => !(p.salud || /salud/i.test(p.titulo)));
  const lista = [...deMarca, ...videos.filter((p) => !deMarca.includes(p))].flatMap((p) => p.videos.map((v, i) => ({ p, v, i })));
  const widgetVideos = widgetCarrusel({
    clase: "ios-widget-chico",
    etiqueta: "Videos",
    cada: 3300,
    elementos: lista.slice(0, 14).map(({ p, v, i }) => ({
      imagen: v.poster,
      chip: [crear("span", { innerHTML: ICONO_PLAY }), duracion(v.dur)],
      titulo: [crear("strong", { textContent: `${videosSueltos().length} videos` })],
      p,
      i,
    })),
    alTocar: (x, origen) => abrirVideos(x.p, origen, x.i),
  });

  const conNombre = (widget, nombre) => crear("div", { className: "ios-con-nombre" }, [widget, crear("span", { className: "ios-nombre", textContent: nombre })]);
  const buscar = crear("button", { type: "button", className: "ios-buscar" }, [crear("span", { innerHTML: svgIcono("buscar") }), "Buscar"]);
  buscar.addEventListener("click", () => abrirSpotlight());

  const pantalla = crear("div", { className: "ios-pantalla" }, [
    conNombre(widgetDestacados, "Destacados"),
    conNombre(widgetVideos, "Videos"),
    ...APPS_IOS.carpetas.map((a) => appIOS(a)),
    ...APPS_IOS.tuyo.map((a) => appIOS(a)).filter(Boolean),
    ...APPS_IOS.redes.map((a) => appIOS(a)).filter(Boolean),
  ]);
  const ios = crear("div", { className: "ios", id: "ios" }, [
    pantalla,
    // "Buscar" y, en el celular, el botón para verlo en horizontal
    crear("div", { className: "ios-acciones" }, [buscar, botonesGirar()]),
    crear("nav", { className: "ios-dock", "aria-label": "Dock" }, APPS_IOS.dock.map((a) => appIOS(a, false)).filter(Boolean)),
  ]);
  document.body.insertBefore(ios, $("#ventanas"));
  // Retraso de la entrada (al desbloquear, las apps aparecen en cascada)
  $$(".ios-pantalla > *, .ios-buscar, .ios-girar, .ios-dock", ios).forEach((el, i) => el.style.setProperty("--retraso", `${i * 35}ms`));

  // Fondo del celular: una de tus fotos. En la pantalla de bloqueo se ve nítida y al entrar
  // se desenfoca para ser el fondo de la pantalla de inicio, como en el iPhone.
  if (destacadas[0]) $("#fondo").append(crear("div", { className: "fondo-foto", style: `background-image: url("${destacadas[0].imagen}")` }));

  // En celular no se usa el reel de fondo: el video se pausa (en el computador sigue)
  const ajustarFondo = () => {
    const v = $("#fondo .fondo-video");
    if (!v) return;
    if (esCelular()) {
      $("#fondo").classList.add("sin-video-celular");
      v.pause();
    } else {
      $("#fondo").classList.remove("sin-video-celular");
      if ($("#fondo").classList.contains("con-video") && !movimientoReducido) v.play().catch(() => {});
    }
  };
  ajustarFondo();
  addEventListener("resize", ajustarFondo);

  // El reflejo del vidrio (íconos, "Buscar" y dock) sigue la inclinación del celular, como en iOS 26
  let cuadroLuz = 0;
  addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma == null || cuadroLuz || movimientoReducido) return;
      cuadroLuz = requestAnimationFrame(() => {
        cuadroLuz = 0;
        document.documentElement.classList.add("con-giroscopio");
        document.documentElement.style.setProperty("--luz", Math.max(-1, Math.min(1, e.gamma / 35)).toFixed(2));
      });
    },
    { passive: true }
  );

  // Barrita de inicio: deslizar hacia arriba desde abajo cierra la app abierta, como en el iPhone
  const barrita = crear("div", { className: "ios-barrita", "aria-hidden": "true" }, [crear("i")]);
  document.body.append(barrita);
  let y0 = null;
  barrita.addEventListener("pointerdown", (e) => {
    y0 = e.clientY;
    barrita.setPointerCapture(e.pointerId);
  });
  barrita.addEventListener("pointerup", (e) => {
    if (y0 !== null && y0 - e.clientY > 30) ventanaActiva()?.cerrar();
    y0 = null;
  });
  barrita.addEventListener("click", () => ventanaActiva()?.cerrar());
}

// ---------- Girar el celular ----------
const ICONO_GIRAR = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M3 9.5a9 9 0 0 1 3-5.5M3 4v5.5h5.5"/></svg>`;
const enHorizontal = () => innerWidth > innerHeight;

// Pantalla que guía para girar el celular, con un celular animado que gira hacia donde hay que ponerlo.
// hacia: "horizontal" (para ver el escritorio de computador) o "vertical" (para la versión de celular).
// Se cierra sola apenas giran el celular; el botón de abajo la cierra sin girar.
function pantallaGirar(hacia, { boton = "Cancelar", alTerminar = () => {}, alBoton = () => {} } = {}) {
  $(".girar")?.remove();
  const textoBoton = crear("button", { type: "button", className: "girar-boton" }, [boton]);
  const capa = crear("div", { className: `girar hacia-${hacia}`, role: "dialog", "aria-modal": "true", "aria-label": "Gira tu celular" }, [
    crear("div", { className: "girar-telefono", "aria-hidden": "true" }, [crear("span")]),
    crear("h2", { textContent: "Gira tu celular" }),
    crear("p", {
      textContent:
        hacia === "horizontal"
          ? "Mi portafolio es un escritorio de computador. Ponlo en horizontal para verlo como fue diseñado."
          : "Ponlo en vertical para ver la versión para celular.",
    }),
    textoBoton,
  ]);
  document.body.append(capa);
  let hecho = false;
  const cerrar = (porBoton) => {
    if (hecho) return;
    hecho = true;
    removeEventListener("resize", revisar);
    capa.classList.add("fuera");
    setTimeout(() => capa.remove(), 450);
    (porBoton ? alBoton : alTerminar)();
  };
  const revisar = () => (hacia === "horizontal") === enHorizontal() && cerrar(false);
  addEventListener("resize", revisar);
  textoBoton.addEventListener("click", () => cerrar(true));
  return capa;
}

// Intenta girar la pantalla solo (Android lo permite en pantalla completa). Si no se puede, muestra la guía.
async function girarCelular(hacia) {
  if ((hacia === "horizontal") === enHorizontal()) return;
  try {
    if (!screen.orientation?.lock || !document.documentElement.requestFullscreen) throw 0;
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: "hide" });
    await screen.orientation.lock(hacia === "horizontal" ? "landscape" : "portrait");
  } catch {
    if (document.fullscreenElement && !screen.orientation?.type?.startsWith(hacia === "horizontal" ? "landscape" : "portrait")) document.exitFullscreen?.().catch(() => {});
    pantallaGirar(hacia);
  }
}

// Al entrar desde un teléfono vertical: se invita a girarlo para ver el escritorio como fue diseñado.
// Apenas lo giran, sigue el arranque. "Seguir en vertical" muestra el diseño para celular
// (esa elección se recuerda durante la visita).
function pedirHorizontal(alSeguir) {
  let vertical = false;
  try {
    vertical = sessionStorage.getItem("vista-vertical") === "1";
  } catch {}
  if (!esTelefono() || enHorizontal() || vertical) return alSeguir();
  pantallaGirar("horizontal", {
    boton: "Seguir en vertical",
    alTerminar: alSeguir,
    alBoton: () => {
      try {
        sessionStorage.setItem("vista-vertical", "1");
      } catch {}
      alSeguir();
    },
  });
}

// Botón para cambiar de orientación, en las dos posiciones del celular:
// de pie (pantalla de inicio) → "Horizontal"; de lado (escritorio de computador) → "Vertical".
function botonesGirar() {
  const horizontal = crear("button", { type: "button", className: "ios-girar", "aria-label": "Ver en horizontal, como computador" }, [crear("span", { innerHTML: ICONO_GIRAR }), "Horizontal"]);
  horizontal.addEventListener("click", () => girarCelular("horizontal"));
  const vertical = crear("button", { type: "button", className: "boton-vertical", "aria-label": "Ver en vertical, versión para celular" }, [crear("span", { innerHTML: ICONO_GIRAR }), "Vertical"]);
  vertical.addEventListener("click", () => girarCelular("vertical"));
  document.body.append(vertical);
  return horizontal;
}
