// =====================================================================
//  Barra de menús, clic derecho, Spotlight y Centro de control
// =====================================================================

let actualizarMenuVentana = () => {};

function cerrarMenus() {
  let habia = false;
  $$(".menu.abierto").forEach((m) => {
    habia = true;
    m.classList.remove("abierto");
    $(".menu-titulo", m).setAttribute("aria-expanded", "false");
  });
  const ctx = $("#menu-contextual");
  if (!ctx.hidden) {
    habia = true;
    ctx.hidden = true;
  }
  return habia;
}
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".menu, .menu-contextual")) cerrarMenus();
  if (!e.target.closest(".paleta-verde")) cerrarPaleta();
});

// Opción de menú. "marca" pone una palomita (check) o un rombo (ventana minimizada) a la izquierda.
function itemMenu(texto, accion, atajo = "", desactivado = false, marca = "") {
  const b = crear("button", { type: "button", role: "menuitem", disabled: desactivado, className: marca ? `con-marca marca-${marca}` : "" }, [
    crear("span", { textContent: texto }),
    atajo ? crear("kbd", { className: "menu-atajo", textContent: atajo }) : null,
  ]);
  b.addEventListener("click", () => {
    if (b.classList.contains("parpadeo")) return;
    const ejecutar = () => {
      b.classList.remove("parpadeo");
      cerrarMenus();
      accion(b);
    };
    if (movimientoReducido) return ejecutar();
    // Como en macOS, la opción elegida parpadea antes de cerrar el menú
    b.classList.add("parpadeo");
    setTimeout(ejecutar, 110);
  });
  return b;
}

// Submenú: se abre a la derecha al pasar el mouse (el chevron indica que tiene más opciones)
function submenu(texto, items, desactivado = false) {
  const boton = crear("button", { type: "button", role: "menuitem", "aria-haspopup": "true", disabled: desactivado, className: "con-sub" }, [
    crear("span", { textContent: texto }),
    crear("span", { className: "menu-chevron", innerHTML: CHEVRON_DER }),
  ]);
  return crear("div", { className: `menu-sub${desactivado ? " desactivado" : ""}` }, [boton, crear("div", { className: "menu-lista", role: "menu" }, items)]);
}

const ATAJO_BUSCAR = esMac ? "⌘K" : "Ctrl+K";

function ocultarTodo() {
  ventanasVisibles().forEach((v, i) => setTimeout(() => minimizar(v), i * 70));
}
function mostrarTodo() {
  [...ventanas.values()].filter((v) => v.classList.contains("minimizada")).forEach((v, i) => setTimeout(() => restaurar(v), i * 70));
}
function traerTodoAlFrente() {
  ventanasVisibles()
    .sort((a, b) => a.style.zIndex - b.style.zIndex)
    .forEach((v) => alFrente(v));
}

// Barra de menús con el orden de macOS: logo, app (en negrita), Archivo, Visualización, menús propios, Ventana y Ayuda
function construirMenus() {
  const menus = $("#menus");
  const menu = (titulo, items, { logo = false, negrita = false, movil = true } = {}) => {
    const boton = crear("button", { type: "button", className: `menu-titulo${logo ? " menu-logo" : ""}${negrita ? " menu-app" : ""}`, "aria-haspopup": "true", "aria-expanded": "false", "aria-label": logo ? "Menú principal" : null });
    if (logo) boton.innerHTML = svgIcono("logo");
    else boton.textContent = titulo;
    const lista = crear("div", { className: "menu-lista", role: "menu" });
    const llenar = () => lista.replaceChildren(...(typeof items === "function" ? items() : items));
    llenar();
    const caja = crear("div", { className: `menu${movil ? "" : " solo-escritorio"}` }, [boton, lista]);
    caja.llenar = llenar;
    boton.addEventListener("click", () => {
      const abrir = !caja.classList.contains("abierto");
      cerrarMenus();
      cerrarCentroControl();
      if (abrir) {
        llenar();
        caja.classList.add("abierto");
        boton.setAttribute("aria-expanded", "true");
        $(".menu-busqueda input", lista)?.focus();
      }
    });
    boton.addEventListener("pointerenter", () => {
      if ($(".menu.abierto") && !caja.classList.contains("abierto")) boton.click();
    });
    return caja;
  };
  const sep = () => crear("hr");
  const va = () => ventanaActiva();
  const ordenar = () => ordenarEscritorio(Math.floor(Math.random() * 1e9));

  const logoMenu = menu(
    "",
    () => [
      itemMenu("Acerca de este portafolio", abrirAcercaDe),
      sep(),
      itemMenu("Centro de control…", () => abrirCentroControl()),
      itemMenu("Cambiar fondo de pantalla", () => cambiarFondo()),
      sep(),
      itemMenu("Mission Control", missionControl, "F3"),
      itemMenu("Buscar…", () => abrirSpotlight(), ATAJO_BUSCAR),
      sep(),
      itemMenu("Escribir un mensaje…", (o) => abrirContacto(o)),
    ],
    { logo: true }
  );

  const appMenu = menu(
    DATOS.nombre,
    () => [
      itemMenu(`Acerca de ${DATOS.nombre}`, abrirAcercaDe),
      sep(),
      submenu("Servicios", [...DATOS.servicios.lista.map((s) => itemMenu(`Cotizar ${s.nombre.toLowerCase()}…`, (o) => abrirContacto(o, s.nombre))), itemMenu("Otra cosa…", (o) => abrirContacto(o, "Otro")), sep(), itemMenu("Ver todos los servicios", abrirServicios)]),
      sep(),
      itemMenu(`Ocultar ${DATOS.nombre}`, ocultarTodo, "", !ventanasVisibles().length),
      itemMenu("Mostrar todo", mostrarTodo, "", !$(".ventana.minimizada")),
      sep(),
      itemMenu(`Salir de ${DATOS.nombre}`, () => [...ventanas.values()].forEach((x) => x.cerrar()), "", !ventanas.size),
    ],
    { negrita: true, movil: false }
  );

  const archivo = menu(
    "Archivo",
    () => {
      const sel = $(".icono.seleccionado");
      return [
        itemMenu("Nueva ventana del Finder", () => abrirFinder(null)),
        itemMenu("Abrir…", () => abrirSpotlight(), ATAJO_BUSCAR),
        sep(),
        itemMenu("Obtener información", () => abrirInfo(sel), "", !sel),
        itemMenu("Vista rápida", () => quickLook(sel), "Espacio", !sel?.querySelector(".icono-foto")),
        sep(),
        itemMenu("Cerrar ventana", () => va()?.cerrar(), "Esc", !va()),
      ];
    },
    { movil: false }
  );

  const visualizacion = menu(
    "Visualización",
    () => [
      itemMenu("Ordenar escritorio", ordenar),
      itemMenu("Ampliación del Dock", () => dockLupa.alternar(), "", !conMouse, dockLupa.conAmpliacion() ? "check" : ""),
      sep(),
      submenu("Fondo de pantalla", FONDOS.map((f, i) => itemMenu(f.nombre, () => cambiarFondo(i), "", false, i === fondoActual ? "check" : ""))),
      sep(),
      itemMenu("Mission Control", missionControl, "F3"),
    ],
    { movil: false }
  );

  const proyectos = menu("Proyectos", () => [
    ...categorias().map((cat) => itemMenu(cat, (o) => abrirFinder(cat, o))),
    sep(),
    itemMenu("Selección", abrirSeleccion),
  ]);

  const ir = menu("Ir", () => [
    itemMenu("Sobre mí", abrirSobre),
    itemMenu("Servicios", abrirServicios),
    itemMenu("Selección", abrirSeleccion),
    itemMenu("Contacto…", (o) => abrirContacto(o)),
    sep(),
    itemMenu("Buscar…", () => abrirSpotlight(), ATAJO_BUSCAR),
  ]);

  const ventanaMenu = menu(
    "Ventana",
    () => {
      const v = va();
      const sin = !v;
      const abiertas = [...ventanas.values()].sort((a, b) => ($(".v-titulo", a).textContent || "").localeCompare($(".v-titulo", b).textContent || "", "es"));
      return [
        itemMenu("Minimizar", () => minimizar(v), `${ATAJO}M`, sin),
        itemMenu("Zoom", () => acomodar(v, v.dataset.acomodo === "rellenar" ? "restaurar" : "rellenar"), "", sin),
        sep(),
        itemMenu("Rellenar", () => acomodar(v, "rellenar"), `${ATAJO}F`, sin),
        itemMenu("Centrar", () => acomodar(v, "centrar"), `${ATAJO}C`, sin),
        submenu(
          "Mover y redimensionar",
          [
            crear("span", { className: "menu-seccion", textContent: "Mitades" }),
            itemMenu("Izquierda", () => acomodar(v, "izquierda"), `${ATAJO}←`),
            itemMenu("Derecha", () => acomodar(v, "derecha"), `${ATAJO}→`),
            itemMenu("Arriba", () => acomodar(v, "arriba"), `${ATAJO}↑`),
            itemMenu("Abajo", () => acomodar(v, "abajo"), `${ATAJO}↓`),
            sep(),
            itemMenu("Volver al tamaño anterior", () => acomodar(v, "restaurar"), `${ATAJO}R`, !v?.dataset.acomodo),
          ],
          sin
        ),
        sep(),
        itemMenu("Mission Control", missionControl, "F3"),
        itemMenu("Traer todo al frente", traerTodoAlFrente, "", !ventanasVisibles().length),
        ...(abiertas.length
          ? [sep(), ...abiertas.map((x) => itemMenu($(".v-titulo", x).textContent || "Acerca de", () => alFrente(x), "", false, x === v ? "check" : x.classList.contains("minimizada") ? "rombo" : ""))]
          : []),
      ];
    },
    { movil: false }
  );
  actualizarMenuVentana = () => ventanaMenu.classList.contains("abierto") && ventanaMenu.llenar();

  const ayuda = menu(
    "Ayuda",
    () => {
      const campo = crear("input", { type: "search", placeholder: "Buscar", "aria-label": "Buscar en el portafolio", spellcheck: false, autocomplete: "off" });
      campo.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        const texto = campo.value;
        cerrarMenus();
        abrirSpotlight(texto);
      });
      return [
        crear("label", { className: "menu-busqueda" }, [crear("span", { innerHTML: svgIcono("buscar") }), campo]),
        sep(),
        itemMenu("Cómo usar este escritorio", () =>
          aviso(conMouse ? "Doble clic abre · espacio: vista rápida · lleva una ventana a un borde para acomodarla · F3: Mission Control" : "Toca un archivo para abrirlo · desliza el dock", { titulo: "Cómo usar este escritorio" })
        ),
        itemMenu("Atajos de teclado", abrirAtajos),
        sep(),
        itemMenu("Escribir un mensaje…", (o) => abrirContacto(o)),
      ];
    },
    { movil: false }
  );

  menus.append(logoMenu, appMenu, archivo, visualizacion, proyectos, ir, ventanaMenu, ayuda);

  // Lado derecho: batería, wifi, Spotlight, Centro de control y reloj
  const estado = $("#estado");
  const icono = (nombre, clase, tip) => crear("span", { className: `estado-icono ${clase || ""}`, dataset: { tip }, innerHTML: svgIcono(nombre) });
  const buscar = crear("button", { type: "button", className: "estado-boton", "aria-label": "Spotlight", dataset: { tip: "Spotlight" }, innerHTML: svgIcono("buscar"), onclick: () => abrirSpotlight() });
  const control = crear("button", { type: "button", className: "estado-boton", id: "boton-centro-control", "aria-label": "Centro de control", dataset: { tip: "Centro de control" }, innerHTML: svgIcono("control"), onclick: () => abrirCentroControl() });
  estado.prepend(icono("bateria", "bateria", "Batería: 100 %"), icono("wifi", "", "Wi‑Fi: conectado"), buscar, control);
}

// Menú del clic derecho (en el escritorio, en un archivo o en el dock)
function mostrarContextual(items, x, y, arriba = false) {
  const ctx = $("#menu-contextual");
  cerrarMenus();
  ctx.replaceChildren(...items);
  ctx.hidden = false;
  const w = ctx.offsetWidth;
  const h = ctx.offsetHeight;
  ctx.style.left = `${Math.max(8, Math.min(arriba ? x - w / 2 : x, innerWidth - w - 8))}px`;
  ctx.style.top = `${Math.max(28, arriba ? y - h - 10 : Math.min(y, innerHeight - h - 8))}px`;
}

function menuContextual() {
  document.addEventListener("contextmenu", (e) => {
    const sep = () => crear("hr");
    const item = e.target.closest(".dock-item");
    if (item) {
      e.preventDefault();
      const v = item.classList.contains("dock-mini") ? [...ventanas.values()].find((x) => x.mini === item) : ventanas.get(item.dataset.ventana);
      const acciones = item.href
        ? [itemMenu("Abrir en una pestaña nueva", () => open(item.href, "_blank", "noopener"))]
        : v
          ? [
              itemMenu(v.classList.contains("minimizada") ? "Restaurar" : "Mostrar", () => alFrente(v)),
              itemMenu("Minimizar", () => minimizar(v), "", v.classList.contains("minimizada")),
              sep(),
              itemMenu("Cerrar", () => v.cerrar()),
            ]
          : [itemMenu("Abrir", () => item.click())];
      const r = item.getBoundingClientRect();
      const lupa = itemMenu(dockLupa.conAmpliacion() ? "Desactivar ampliación" : "Activar ampliación", () => dockLupa.alternar(), "", !conMouse);
      return mostrarContextual([...acciones, sep(), lupa], r.left + r.width / 2, $("#dock").getBoundingClientRect().top, true);
    }
    if (!e.target.closest(".escritorio")) return;
    e.preventDefault();
    const ic = e.target.closest(".icono");
    const items = ic
      ? [
          itemMenu("Abrir", () => ic.abrir()),
          itemMenu("Vista rápida", () => quickLook(ic), "Espacio", !ic.querySelector(".icono-foto")),
          itemMenu("Obtener información", () => abrirInfo(ic)),
          sep(),
          itemMenu("Copiar correo de contacto", copiarCorreo),
        ]
      : [
          itemMenu("Nueva ventana del Finder", () => abrirFinder(null)),
          itemMenu("Acerca de este portafolio", abrirAcercaDe),
          sep(),
          itemMenu("Cambiar fondo de pantalla", () => cambiarFondo()),
          itemMenu("Ordenar escritorio", () => ordenarEscritorio(Math.floor(Math.random() * 1e9))),
          sep(),
          itemMenu("Sobre mí", abrirSobre),
          itemMenu("Escribir un mensaje", (o) => abrirContacto(o)),
        ];
    mostrarContextual(items, e.clientX, e.clientY);
  });
}

// =====================================================================
//  Spotlight: busca secciones, carpetas, proyectos y servicios (Ctrl K o ⌘K)
// =====================================================================

function sinAcentos(t) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

const GRUPOS_SPOTLIGHT = ["Secciones", "Carpetas", "Proyectos", "Videos", "Servicios"];

function resultadosSpotlight() {
  const r = [
    { grupo: "Secciones", titulo: "Sobre mí", sub: "Documento", icono: "contactos", abrir: abrirSobre },
    { grupo: "Secciones", titulo: "Servicios", sub: "Documento", icono: "textedit", abrir: abrirServicios },
    { grupo: "Secciones", titulo: "Contacto", sub: "Escríbeme", icono: "mail", abrir: (o) => abrirContacto(o) },
    { grupo: "Secciones", titulo: "Selección", sub: "Mis fotos favoritas", icono: "fotos", abrir: abrirSeleccion },
    ...categorias().map((c) => ({ grupo: "Carpetas", titulo: c, sub: "Carpeta", icono: "carpeta", abrir: (o) => abrirFinder(c, o) })),
    ...DATOS.proyectos.lista.map((p) => ({ grupo: "Proyectos", titulo: p.titulo, sub: [p.categoria, p.tipo, p.anio].filter(Boolean).join(" · "), imagen: p.portada, abrir: (o) => abrirSesion(p, o) })),
    ...DATOS.proyectos.lista
      .filter((p) => p.videos?.length)
      .flatMap((p) => p.videos.map((x, i) => ({ grupo: "Videos", titulo: x.titulo, sub: p.titulo, imagen: x.poster, abrir: (o) => abrirVideos(p, o, i) }))),
    ...DATOS.servicios.lista.map((sv) => ({ grupo: "Servicios", titulo: `Cotizar ${sv.nombre.toLowerCase()}`, sub: "Servicio", icono: "servicios", abrir: (o) => abrirContacto(o, sv.nombre) })),
    { grupo: "Servicios", titulo: "Otro servicio", sub: "Escríbeme lo que necesitas", icono: "servicios", abrir: (o) => abrirContacto(o, "Otro") },
  ];
  r.forEach((x) => (x.clave = sinAcentos(`${x.titulo} ${x.sub}`)));
  return r;
}

function abrirSpotlight(texto = "") {
  cerrarMenus();
  cerrarCentroControl();
  let sp = $("#spotlight");
  if (!sp) {
    const todos = resultadosSpotlight();
    const entrada = crear("input", { type: "search", placeholder: "Buscar en el portafolio", "aria-label": "Buscar", autocomplete: "off", spellcheck: false });
    const lista = crear("ul", { className: "sp-resultados", role: "listbox" });
    let elegido = 0;
    let vistos = [];
    const filas = () => $$("li[data-i]", lista);
    const marcar = () => filas().forEach((li) => li.classList.toggle("elegido", Number(li.dataset.i) === elegido));
    const abrirResultado = (i) => {
      const x = vistos[i];
      if (!x) return;
      cerrarSpotlight();
      x.abrir(null);
    };
    const fila = (x, i) => {
      const fig = x.imagen ? imagenMini(x.imagen) : crear("span", { innerHTML: svgIcono(x.icono) });
      const li = crear("li", { role: "option", dataset: { i } }, [
        crear("span", { className: "sp-icono" }, [fig]),
        crear("span", { className: "sp-texto" }, [crear("strong", { textContent: x.titulo }), crear("small", { textContent: x.sub })]),
        crear("kbd", { textContent: "↵" }),
      ]);
      li.addEventListener("pointermove", () => {
        if (elegido === i) return;
        elegido = i;
        marcar();
      });
      li.addEventListener("click", () => abrirResultado(i));
      return li;
    };
    const pintar = () => {
      const q = sinAcentos(entrada.value.trim());
      const coinciden = q ? todos.filter((x) => q.split(/\s+/).every((w) => x.clave.includes(w))) : todos.filter((x) => x.grupo === "Secciones" || x.grupo === "Carpetas");
      // El mejor resultado primero (el que empieza con lo que escribiste), luego por grupos
      const mejor = q ? coinciden.find((x) => sinAcentos(x.titulo).startsWith(q)) || coinciden[0] : null;
      const resto = coinciden.filter((x) => x !== mejor);
      const grupos = GRUPOS_SPOTLIGHT.map((g) => [g, resto.filter((x) => x.grupo === g).slice(0, q ? 5 : 6)]).filter(([, xs]) => xs.length);
      vistos = [...(mejor ? [mejor] : []), ...grupos.flatMap(([, xs]) => xs)];
      elegido = 0;
      const nodos = [];
      let i = 0;
      if (mejor) nodos.push(crear("li", { className: "sp-seccion", textContent: "Mejor resultado" }), fila(mejor, i++));
      grupos.forEach(([g, xs]) => {
        nodos.push(crear("li", { className: "sp-seccion", textContent: !q && g === "Secciones" ? "Sugerencias" : g }));
        xs.forEach((x) => nodos.push(fila(x, i++)));
      });
      lista.replaceChildren(...(vistos.length ? nodos : [crear("li", { className: "sp-vacio", textContent: "Sin resultados" })]));
      lista.scrollTop = 0;
      marcar();
    };
    entrada.addEventListener("input", pintar);
    entrada.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!vistos.length) return;
        elegido = (elegido + (e.key === "ArrowDown" ? 1 : -1) + vistos.length) % vistos.length;
        marcar();
        filas()[elegido]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") abrirResultado(elegido);
    });
    sp = crear("div", { id: "spotlight", className: "spotlight", hidden: true }, [
      crear("div", { className: "sp-caja" }, [crear("label", { className: "sp-barra" }, [crear("span", { className: "sp-lupa", innerHTML: svgIcono("buscar") }), entrada]), lista]),
    ]);
    sp.addEventListener("pointerdown", (e) => e.target === sp && cerrarSpotlight());
    document.body.append(sp);
    sp.pintar = pintar;
  }
  sp.hidden = false;
  const entrada = $("input", sp);
  entrada.value = texto;
  sp.pintar();
  requestAnimationFrame(() => entrada.focus());
}

function cerrarSpotlight() {
  const sp = $("#spotlight");
  if (!sp || sp.hidden) return false;
  sp.hidden = true;
  return true;
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!cerrarSpotlight()) abrirSpotlight();
  }
});

// =====================================================================
//  Centro de control: fondo de pantalla, brillo, ampliación del Dock y atajos
// =====================================================================

function brilloGuardado() {
  try {
    return Number(localStorage.getItem("brillo")) || 100;
  } catch {
    return 100;
  }
}
function aplicarBrillo(valor) {
  let capa = $("#brillo");
  if (!capa) {
    capa = crear("div", { id: "brillo", className: "capa-brillo", "aria-hidden": "true" });
    document.body.append(capa);
  }
  capa.style.opacity = String(((100 - valor) / 100) * 0.8);
  try {
    localStorage.setItem("brillo", valor);
  } catch {}
}
function muestraDeFondo(f) {
  if (f.video) return `background: #111 url("${f.poster}") center / cover`;
  const [a, b, c] = f.colores;
  return `background: radial-gradient(circle at 25% 25%, ${a}, transparent 62%), radial-gradient(circle at 80% 30%, ${b}, transparent 58%), radial-gradient(circle at 40% 88%, ${c}, transparent 62%), ${f.base}`;
}

function abrirCentroControl() {
  if (cerrarCentroControl()) return;
  cerrarMenus();
  cerrarSpotlight();
  $("#boton-centro-control")?.classList.add("activo");
  const muestras = FONDOS.map((f, i) => {
    const b = crear("button", { type: "button", className: `cc-muestra${i === fondoActual ? " activo" : ""}`, "aria-label": f.nombre, dataset: { tip: f.nombre }, style: muestraDeFondo(f) });
    b.addEventListener("click", () => {
      cambiarFondo(i);
      $$(".cc-muestra").forEach((x, j) => x.classList.toggle("activo", j === i));
    });
    return b;
  });
  const brillo = crear("input", { type: "range", min: 30, max: 100, value: brilloGuardado(), "aria-label": "Brillo de la pantalla" });
  const pintarBrillo = () => {
    brillo.style.setProperty("--v", `${((brillo.value - 30) / 70) * 100}%`);
    aplicarBrillo(Number(brillo.value));
  };
  brillo.addEventListener("input", pintarBrillo);
  const estadoLupa = () => (dockLupa.conAmpliacion() ? "Activada" : "Desactivada");
  const lupa = crear("button", { type: "button", className: `cc-boton${dockLupa.conAmpliacion() ? " activo" : ""}`, "aria-pressed": String(dockLupa.conAmpliacion()), disabled: !conMouse }, [
    crear("span", { className: "cc-circulo", innerHTML: ICONO_DOCK }),
    crear("span", {}, [crear("strong", { textContent: "Ampliación" }), crear("small", { textContent: estadoLupa() })]),
  ]);
  lupa.addEventListener("click", () => {
    dockLupa.alternar();
    const on = dockLupa.conAmpliacion();
    lupa.classList.toggle("activo", on);
    lupa.setAttribute("aria-pressed", String(on));
    $("small", lupa).textContent = estadoLupa();
  });
  const accion = (texto, icono, fn) =>
    crear("button", { type: "button", className: "cc-boton", onclick: () => (cerrarCentroControl(), fn()) }, [crear("span", { className: "cc-circulo", innerHTML: icono }), crear("span", {}, [crear("strong", { textContent: texto })])]);
  const wa = red("WhatsApp")?.url;
  const cc = crear("div", { className: "centro-control", id: "centro-control", role: "dialog", "aria-label": "Centro de control" }, [
    crear("section", { className: "cc-modulo cc-ancho" }, [crear("h4", { textContent: "Fondo de pantalla" }), crear("div", { className: "cc-muestras" }, muestras)]),
    crear("section", { className: "cc-modulo cc-ancho" }, [crear("h4", { textContent: "Pantalla" }), crear("label", { className: "cc-deslizador" }, [crear("span", { className: "cc-sol", innerHTML: ICONO_SOL }), brillo])]),
    crear("section", { className: "cc-modulo" }, [lupa]),
    crear("section", { className: "cc-modulo cc-lista" }, [accion("Mission Control", ICONO_MISSION, missionControl), accion("Ordenar", ICONO_ORDENAR, () => ordenarEscritorio(Math.floor(Math.random() * 1e9)))]),
    crear("section", { className: "cc-modulo cc-ancho" }, [
      crear("h4", { textContent: "Contacto" }),
      crear("div", { className: "cc-contacto" }, [
        wa ? crear("a", { className: "cc-chip", href: wa, target: "_blank", rel: "noopener" }, [crear("span", { innerHTML: svgIcono("whatsapp") }), "WhatsApp"]) : null,
        crear("button", { type: "button", className: "cc-chip", onclick: () => (cerrarCentroControl(), abrirContacto(null)) }, [crear("span", { innerHTML: svgIcono("mail") }), "Escribir"]),
      ]),
    ]),
  ]);
  document.body.append(cc);
  pintarBrillo();
}

function cerrarCentroControl() {
  const cc = $("#centro-control");
  if (!cc) return false;
  $("#boton-centro-control")?.classList.remove("activo");
  cc.removeAttribute("id");
  cc.classList.add("cerrando");
  setTimeout(() => cc.remove(), movimientoReducido ? 0 : 160);
  return true;
}

document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".centro-control, #boton-centro-control")) cerrarCentroControl();
});
