// =====================================================================
//  Celular: pantalla de inicio al estilo iPhone (iOS)
//  En el celular no se ve el escritorio de Mac: se ve una pantalla de inicio como la del iPhone,
//  con la cuadrícula de 4 columnas, widgets (tu reel y tu Selección), las apps, "Buscar" y el dock
//  de vidrio. Las apps se abren a pantalla completa: "‹ Inicio" o deslizar hacia arriba desde la
//  barrita de abajo las cierra. En el computador nada de esto se ve (ver estilos.css, parte 11).
// =====================================================================

// Las apps de la pantalla de inicio. icono: nombre de iconos.js
const APPS_IOS = {
  carpetas: [
    { nombre: "Fotografía", icono: "photoshop", abrir: (o) => abrirFinder("Fotografía", o) },
    { nombre: "Video", icono: "davinci", abrir: (o) => abrirFinder("Video", o) },
    { nombre: "Diseño", icono: "illustrator", abrir: (o) => abrirFinder("Diseño gráfico", o) },
    { nombre: "Web", icono: "web", abrir: (o) => abrirFinder("Diseño web", o) },
  ],
  resto: [
    { nombre: "Sobre mí", icono: "notas", abrir: abrirSobre },
    { nombre: "Servicios", icono: "servicios", abrir: abrirServicios },
    { nombre: "Instagram", icono: "instagram", enlace: () => red("Instagram")?.url },
    { nombre: "TikTok", icono: "tiktok", enlace: () => red("TikTok")?.url },
    { nombre: "Facebook", icono: "facebook", enlace: () => red("Facebook")?.url },
  ],
  dock: [
    { nombre: "Archivos", icono: "finder", abrir: (o) => abrirFinder(null, o) },
    { nombre: "Fotos", icono: "fotos", abrir: abrirSeleccion },
    { nombre: "Mail", icono: "mail", abrir: (o) => abrirContacto(o) },
    { nombre: "WhatsApp", icono: "whatsapp-app", enlace: () => red("WhatsApp")?.url },
  ],
};

// Un ícono de app: cuadro redondeado (squircle) y su nombre debajo
function appIOS({ nombre, icono, abrir, enlace }, conNombre = true) {
  const url = enlace?.();
  if (enlace && !url) return null;
  const hijos = [crear("span", { className: "icono-img ios-icono", innerHTML: svgIcono(icono) }), conNombre ? crear("span", { className: "ios-nombre", textContent: nombre }) : null];
  const el = url
    ? crear("a", { className: "ios-app", href: url, target: "_blank", rel: "noopener", "aria-label": nombre }, hijos)
    : crear("button", { type: "button", className: "ios-app", "aria-label": nombre }, hijos);
  if (!url) el.addEventListener("click", () => abrir(el));
  return el;
}

function construirIOS() {
  // Widget grande: tu reel, con tu nombre
  const reel = FONDOS.find((f) => f.video);
  const videoReel = crear("video", { muted: true, loop: true, playsInline: true, autoplay: true, preload: "metadata", poster: reel?.poster || "" });
  videoReel.setAttribute("muted", "");
  if (reel) videoReel.src = reel.video;
  const widgetReel = crear("button", { type: "button", className: "ios-widget ios-widget-mediano", "aria-label": "Acerca de mí" }, [videoReel]);
  widgetReel.addEventListener("click", () => abrirSobre(widgetReel));

  // Widget pequeño: tus fotos favoritas, una tras otra
  const fotos = DATOS.seleccion?.fotos || [];
  const capas = [imagenMini(fotos[0]?.imagen || "", { loading: "eager" }), imagenMini(fotos[1]?.imagen || "", { loading: "eager" })];
  capas[0].classList.add("visible");
  const pieSeleccion = crear("span", { className: "ios-widget-pie", textContent: fotos[0]?.tipo || "" });
  const widgetFotos = crear("button", { type: "button", className: "ios-widget ios-widget-chico", "aria-label": "Selección de fotos" }, [...capas, pieSeleccion]);
  widgetFotos.addEventListener("click", () => abrirSeleccion(widgetFotos));
  let actual = 0;
  setInterval(() => {
    if (document.hidden || fotos.length < 2 || !esCelular()) return;
    actual = (actual + 1) % fotos.length;
    const [visible, oculta] = capas[0].classList.contains("visible") ? capas : [capas[1], capas[0]];
    oculta.src = mini(fotos[actual].imagen);
    oculta.classList.add("visible");
    visible.classList.remove("visible");
    pieSeleccion.textContent = fotos[actual].tipo;
  }, 3800);

  const conNombre = (widget, nombre) => crear("div", { className: "ios-con-nombre" }, [widget, crear("span", { className: "ios-nombre", textContent: nombre })]);
  const buscar = crear("button", { type: "button", className: "ios-buscar" }, [crear("span", { innerHTML: svgIcono("buscar") }), "Buscar"]);
  buscar.addEventListener("click", () => abrirSpotlight());

  const pantalla = crear("div", { className: "ios-pantalla" }, [
    conNombre(widgetReel, DATOS.nombre),
    conNombre(widgetFotos, "Selección"),
    ...APPS_IOS.carpetas.map((a) => appIOS(a)),
    ...APPS_IOS.resto.map((a) => appIOS(a)).filter(Boolean),
  ]);
  const ios = crear("div", { className: "ios", id: "ios" }, [
    pantalla,
    buscar,
    crear("nav", { className: "ios-dock", "aria-label": "Dock" }, APPS_IOS.dock.map((a) => appIOS(a, false)).filter(Boolean)),
  ]);
  document.body.insertBefore(ios, $("#ventanas"));
  // Retraso de la entrada (al desbloquear, las apps aparecen en cascada)
  $$(".ios-pantalla > *, .ios-buscar, .ios-dock", ios).forEach((el, i) => el.style.setProperty("--retraso", `${i * 35}ms`));

  // En celular el fondo de pantalla es de color (el reel va en su widget): el video del fondo se pausa
  const ajustarFondo = () => {
    const v = $("#fondo .fondo-video");
    if (!v) return;
    if (esCelular()) {
      $("#fondo").classList.add("sin-video-celular");
      v.pause();
      videoReel.play().catch(() => {});
    } else {
      $("#fondo").classList.remove("sin-video-celular");
      videoReel.pause();
      if ($("#fondo").classList.contains("con-video") && !movimientoReducido) v.play().catch(() => {});
    }
  };
  ajustarFondo();
  addEventListener("resize", ajustarFondo);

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
