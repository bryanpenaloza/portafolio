// =====================================================================
//  Lo que se ve dentro de las ventanas
//  Vista previa de fotos y videos, sitio web, Selección, Sobre mí, Servicios,
//  Contacto, Obtener información, Acerca de y Papelera.
// =====================================================================

// Proyecto con varios videos: como la Vista previa, con las portadas a un lado y el video grande
function abrirVideos(p, origen, inicio = 0) {
  const existente = ventanas.get(`sesion-${slug(p.titulo)}`);
  if (existente?.irA) {
    alFrente(existente);
    existente.irA(inicio);
    return existente;
  }
  const lista = p.videos;
  let actual = 0;
  const reproductor = crear("video", { controls: true, playsInline: true, preload: "metadata" });
  const contador = crear("span", { className: "pv-contador" });
  const subtitulo = crear("span");
  const tira = crear("div", { className: "pv-miniaturas pv-lista-videos" });
  const mostrar = (n, reproducir = true) => {
    actual = (n + lista.length) % lista.length;
    const x = lista[actual];
    reproductor.poster = x.poster || "";
    reproductor.src = x.video;
    if (reproducir) reproductor.play().catch(() => {});
    subtitulo.textContent = x.titulo;
    contador.textContent = `${actual + 1} de ${lista.length}`;
    $$("button", tira).forEach((b, i) => b.classList.toggle("activa", i === actual));
    tira.children[actual]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  lista.forEach((x, i) => {
    const b = crear("button", { type: "button", "aria-label": x.titulo, dataset: { tip: x.titulo } }, [
      imagenMini(x.poster),
      x.dur ? crear("span", { className: "pv-duracion", textContent: duracion(x.dur) }) : null,
    ]);
    b.addEventListener("click", () => mostrar(i));
    tira.append(b);
  });
  // Al terminar un video sigue el siguiente
  reproductor.addEventListener("ended", () => actual < lista.length - 1 && mostrar(actual + 1));
  const barra = crear("div", { className: "pv-barra" }, [
    crear("div", { className: "barra-titulos" }, [crear("strong", { textContent: p.titulo }), subtitulo]),
    crear("span", { className: "grupo-glass pv-controles" }, [
      crear("button", { type: "button", "aria-label": "Video anterior", dataset: { tip: "Anterior" }, innerHTML: CHEVRON_IZQ, onclick: () => mostrar(actual - 1) }),
      contador,
      crear("button", { type: "button", "aria-label": "Video siguiente", dataset: { tip: "Siguiente" }, innerHTML: CHEVRON_DER, onclick: () => mostrar(actual + 1) }),
    ]),
  ]);
  const v = abrirVentana({
    id: `sesion-${slug(p.titulo)}`,
    titulo: p.titulo,
    origen,
    ancho: 980,
    alto: 820,
    clase: "ventana-preview ventana-unificada",
    alCerrar: () => reproductor.pause(),
    contenido: crear("div", { className: "preview" }, [
      tira,
      crear("div", { className: "pv-lado" }, [barra, crear("div", { className: "pv-foto pv-reproductor" }, [reproductor]), p.descripcion ? crear("p", { className: "pv-pie", textContent: p.descripcion }) : null]),
    ]),
  });
  // ← → cambian de video (salvo con el reproductor enfocado, donde adelantan o atrasan)
  v.addEventListener("keydown", (e) => {
    if (e.target === reproductor || e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") mostrar(actual + 1);
    else if (e.key === "ArrowLeft") mostrar(actual - 1);
  });
  v.irA = (n) => mostrar(n);
  mostrar(inicio, inicio > 0);
  return v;
}

// Sitio web: una ventana al estilo de Safari con la página en vivo.
// Mientras carga se ve la captura, y siempre se puede abrir en una pestaña nueva.
function abrirSitio(p, origen) {
  const dominio = dominioDe(p.sitio);
  const captura = crear("img", { className: "sitio-captura", src: p.portada, alt: "" });
  const marco = crear("iframe", { src: p.sitio, title: p.titulo, referrerPolicy: "no-referrer-when-downgrade" });
  marco.addEventListener("load", () => setTimeout(() => captura.classList.add("oculta"), 400));
  const recargar = crear("button", { type: "button", className: "sitio-boton", "aria-label": "Volver a cargar", dataset: { tip: "Volver a cargar" }, innerHTML: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.6v2.9h-2.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  recargar.addEventListener("click", () => (marco.src = p.sitio));
  const barra = crear("div", { className: "sitio-barra" }, [
    recargar,
    crear("span", { className: "sitio-direccion" }, [
      crear("span", { className: "sitio-candado", innerHTML: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="7" rx="1.6" fill="currentColor"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' }),
      dominio,
    ]),
    crear("a", { className: "sitio-abrir", href: p.sitio, target: "_blank", rel: "noopener", dataset: { tip: "Abrir en una pestaña nueva" }, textContent: "Abrir sitio ↗" }),
  ]);
  return abrirVentana({
    id: `sesion-${slug(p.titulo)}`,
    titulo: p.titulo,
    origen,
    ancho: 1180,
    alto: 780,
    clase: "ventana-sitio",
    contenido: crear("div", { className: "sitio" }, [barra, crear("div", { className: "sitio-vista" }, [marco, captura])]),
  });
}

function abrirSesion(p, origen, inicio = 0) {
  if (p.sitio) return abrirSitio(p, origen);
  if (p.videos?.length) return abrirVideos(p, origen, inicio);
  const existente = ventanas.get(`sesion-${slug(p.titulo)}`);
  if (existente?.irA) {
    alFrente(existente);
    existente.irA(inicio);
    return existente;
  }
  const fotos = fotosDe(p.galeria);
  const subtitulo = [p.categoria, p.tipo, p.anio].filter(Boolean).join(" · ");

  if (p.video || !fotos.length) {
    return abrirVentana({
      id: `sesion-${slug(p.titulo)}`,
      titulo: p.titulo,
      origen,
      ancho: 800,
      alto: 540,
      clase: "ventana-video",
      contenido: crear("div", { className: "preview" }, [
        crear("p", { className: "pv-info" }, [crear("strong", { textContent: subtitulo }), p.descripcion ? ` — ${p.descripcion}` : ""]),
        crear("div", { className: "pv-foto pv-video" }, [media({ imagen: p.portada, video: p.video })]),
      ]),
    });
  }

  let actual = 0;
  const nombreFoto = crear("span", { textContent: subtitulo });
  const img = crear("img", { alt: "" });
  const contador = crear("span", { className: "pv-contador" });
  const tira = crear("div", { className: "pv-miniaturas" });
  const mostrar = (n) => {
    actual = (n + fotos.length) % fotos.length;
    img.classList.remove("entrando");
    void img.offsetWidth;
    img.classList.add("entrando");
    img.src = fotos[actual];
    img.alt = `${p.titulo}, foto ${actual + 1} de ${fotos.length}`;
    contador.textContent = `${actual + 1} de ${fotos.length}`;
    if (p.archivos?.[actual]) nombreFoto.textContent = p.archivos[actual];
    $$("button", tira).forEach((b, i) => b.classList.toggle("activa", i === actual));
    tira.children[actual]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    // La siguiente foto se va descargando, para que pasar de una a otra sea inmediato
    if (fotos.length > 1) new Image().src = fotos[(actual + 1) % fotos.length];
  };
  fotos.forEach((src, i) => {
    const b = crear("button", { type: "button", "aria-label": p.archivos?.[i] || `Foto ${i + 1}` }, [imagenMini(src)]);
    b.addEventListener("click", () => mostrar(i));
    tira.append(b);
  });
  const barra = crear("div", { className: "pv-barra" }, [
    crear("div", { className: "barra-titulos" }, [crear("strong", { textContent: p.titulo }), nombreFoto]),
    crear("span", { className: "grupo-glass pv-controles" }, [
      crear("button", { type: "button", "aria-label": "Foto anterior", dataset: { tip: "Foto anterior" }, innerHTML: CHEVRON_IZQ, onclick: () => mostrar(actual - 1) }),
      contador,
      crear("button", { type: "button", "aria-label": "Foto siguiente", dataset: { tip: "Foto siguiente" }, innerHTML: CHEVRON_DER, onclick: () => mostrar(actual + 1) }),
    ]),
  ]);
  const v = abrirVentana({
    id: `sesion-${slug(p.titulo)}`,
    titulo: p.titulo,
    origen,
    ancho: 1080,
    alto: 820,
    clase: "ventana-preview ventana-unificada",
    contenido: crear("div", { className: "preview" }, [
      tira,
      crear("div", { className: "pv-lado" }, [barra, crear("div", { className: "pv-foto" }, [img]), p.descripcion ? crear("p", { className: "pv-pie", textContent: p.descripcion }) : null]),
    ]),
  });
  v.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") mostrar(actual + 1);
    else if (e.key === "ArrowLeft") mostrar(actual - 1);
  });
  // Con el dedo: deslizar la foto a un lado pasa a la siguiente o a la anterior
  const lienzo = $(".pv-foto", v);
  let x0 = null;
  lienzo.addEventListener("pointerdown", (e) => e.pointerType !== "mouse" && (x0 = e.clientX));
  lienzo.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) mostrar(actual + (dx < 0 ? 1 : -1));
  });
  lienzo.addEventListener("pointercancel", () => (x0 = null));
  v.irA = (n) => mostrar(n);
  mostrar(inicio);
  return v;
}

// Diapositivas de "Selección"
function abrirSeleccion(origen) {
  const fotos = DATOS.seleccion?.fotos || [];
  if (!fotos.length) return;
  let actual = 0;
  let pausado = movimientoReducido;
  const capas = [crear("img", { alt: "" }), crear("img", { alt: "" })];
  const pie = crear("p", { className: "dia-pie" });
  const pausa = crear("button", { type: "button", innerHTML: pausado ? ICONO_PLAY : ICONO_PAUSA, "aria-label": "Pausar o reproducir", dataset: { tip: "Pausar o reproducir" } });
  pausa.addEventListener("click", () => {
    pausado = !pausado;
    pausa.innerHTML = pausado ? ICONO_PLAY : ICONO_PAUSA;
  });
  const mostrar = (n) => {
    actual = (n + fotos.length) % fotos.length;
    const f = fotos[actual];
    const [atras, adelante] = capas[0].classList.contains("visible") ? capas : [capas[1], capas[0]];
    adelante.src = f.imagen;
    adelante.alt = f.titulo;
    adelante.classList.add("visible");
    atras.classList.remove("visible");
    pie.replaceChildren(crear("strong", { textContent: f.titulo }), crear("span", { textContent: f.tipo }));
  };
  const escena = crear("button", { type: "button", className: "dia-escena", "aria-label": "Abrir la sesión de esta foto" }, capas);
  escena.addEventListener("click", () => {
    const p = proyectoPorTitulo(fotos[actual].titulo);
    if (p) abrirSesion(p, escena);
  });
  const extra = crear("span", { className: "grupo-glass pv-controles" }, [
    crear("button", { type: "button", "aria-label": "Anterior", dataset: { tip: "Anterior" }, innerHTML: CHEVRON_IZQ, onclick: () => mostrar(actual - 1) }),
    pausa,
    crear("button", { type: "button", "aria-label": "Siguiente", dataset: { tip: "Siguiente" }, innerHTML: CHEVRON_DER, onclick: () => mostrar(actual + 1) }),
  ]);
  const v = abrirVentana({
    id: "seleccion",
    titulo: "Selección",
    origen,
    ancho: 460,
    alto: 600,
    clase: "ventana-diapositivas",
    extra,
    contenido: crear("div", { className: "diapositivas" }, [escena, pie]),
    alCerrar: () => clearInterval(temporizador),
  });
  const temporizador = setInterval(() => {
    if (!pausado && !document.hidden && v.isConnected && !v.classList.contains("minimizada")) mostrar(actual + 1);
  }, 3500);
  mostrar(0);
}

// Sobre mí: título con selección azul, foto y carpetas de tus redes alrededor
function abrirSobre(origen) {
  const s = DATOS.sobreMi;
  const frase = conEnfasis(crear("p", { className: "sm-frase" }), s.frase);
  frase.append(" ", s.continuacion);
  const carpetasRedes = DATOS.contacto.redes.filter((r) => r.url).map((r) => {
    const n = r.nombre.toLowerCase();
    const icono = ICONOS_ORIGINALES[n] || ICONOS[n] ? n : "carpeta";
    return crear("a", { className: "sm-carpeta sm-red", href: r.url, target: "_blank", rel: "noopener" }, [crear("span", { className: "icono-img", innerHTML: svgIcono(icono) }), crear("span", { textContent: r.nombre })]);
  });
  if (DATOS.contacto.cv) {
    const cv = crear("a", { className: "sm-carpeta", href: DATOS.contacto.cv, target: "_blank" }, [crear("span", { className: "icono-img" }), crear("span", { textContent: "CV" })]);
    cv.firstChild.innerHTML = svgIcono("carpeta");
    carpetasRedes.unshift(cv);
  }
  abrirVentana({
    id: "sobre",
    titulo: "Sobre mí",
    origen,
    ancho: 760,
    alto: 600,
    clase: "ventana-documento",
    contenido: crear("article", { className: "sobre-mi" }, [
      crear("h2", { className: "texto-seleccionado" }, [crear("span", { textContent: "sobre mí" })]),
      crear("div", { className: "sm-grid" }, [
        crear("figure", { className: "sm-foto" }, [media({ imagen: DATOS.hero.foto }), crear("figcaption", { textContent: s.nota })]),
        crear("div", {}, [frase, ...(s.parrafos || []).map((t) => crear("p", { textContent: t }))]),
      ]),
      ...(s.habilidades?.length
        ? [
            crear("p", { className: "sm-subtitulo", textContent: "Herramientas que uso" }),
            crear("div", { className: "sm-herramientas" }, s.habilidades.map((h) => crear("span", { className: "sm-app" }, [crear("span", { className: "sm-app-icono", innerHTML: svgIcono(HERRAMIENTAS[h.toLowerCase()] || "documento") }), crear("span", { textContent: h })]))),
          ]
        : []),
      crear("p", { className: "sm-subtitulo", textContent: "Encuéntrame en" }),
      crear("div", { className: "sm-redes" }, carpetasRedes),
      crear("div", { className: "acciones" }, [
        crear("button", { type: "button", className: "boton principal boton-icono", onclick: (e) => abrirContacto(e.currentTarget) }, [crear("span", { className: "boton-icono-img", innerHTML: svgIcono("mail") }), "Escríbeme"]),
      ]),
    ]),
  });
}

// Servicios como "tabla de contenido", con etiquetas de colores
function abrirServicios(origen) {
  const s = DATOS.servicios;
  const colores = ["amarillo", "verde", "rosa", "azul"];
  abrirVentana({
    id: "servicios",
    titulo: "Servicios",
    origen,
    ancho: 820,
    alto: 620,
    clase: "ventana-documento",
    contenido: crear("article", { className: "servicios" }, [
      crear("h2", { className: "titulo-grande", textContent: "tabla de servicios" }),
      crear("p", { className: "servicios-intro", textContent: s.texto }),
      crear("div", { className: "servicios-grilla" }, s.lista.map((sv, i) => crear("section", { className: "servicio" }, [
        crear("span", { className: "servicio-num", textContent: `(${numero(i)})` }),
        crear("div", { className: "servicio-foto" }, [media({ imagen: sv.imagen })]),
        crear("span", { className: `etiqueta ${colores[i % colores.length]}`, textContent: sv.nombre }),
        crear("p", { textContent: sv.texto }),
        crear("ul", {}, sv.incluye.map((x) => crear("li", { textContent: x }))),
        boton("Cotizar", (e) => abrirContacto(e.currentTarget, sv.nombre)),
      ])).concat(
        // "Otro": para lo que no está en la lista; abre el mensaje con un campo para escribir qué necesitas
        crear("section", { className: "servicio servicio-otro" }, [
          crear("span", { className: "servicio-num", textContent: `(${numero(s.lista.length)})` }),
          crear("div", { className: "servicio-foto servicio-mas", "aria-hidden": "true" }, [crear("span", { textContent: "+" })]),
          crear("span", { className: "etiqueta gris", textContent: "Otro" }),
          crear("p", { textContent: "¿Necesitas algo que no está aquí? Cuéntame tu idea y miramos cómo hacerla realidad." }),
          crear("ul", {}, ["Animación o motion", "Contenido para marcas", "Cobertura de un evento", "Lo que se te ocurra"].map((x) => crear("li", { textContent: x }))),
          boton("Escribir", (e) => abrirContacto(e.currentTarget, "Otro")),
        ])
      )),
      crear("h3", { textContent: "Cómo trabajo" }),
      crear("ol", { className: "proceso" }, s.proceso.map((p, i) => crear("li", {}, [crear("span", { className: `etiqueta ${colores[i % colores.length]}`, textContent: p.titulo }), crear("span", { textContent: p.texto })]))),
    ]),
  });
}

// Contacto como un correo nuevo
function abrirContacto(origen, servicio = "") {
  const c = DATOS.contacto;
  const previa = ventanas.get("contacto");
  if (previa) {
    if (servicio) {
      $("select", previa).value = servicio;
      $("select", previa).dispatchEvent(new Event("change"));
    }
    return alFrente(previa);
  }
  const selector = crear("select", { name: "servicio" }, [...(DATOS.servicios?.lista || []).map((s) => s.nombre), "Otro"].map((n) => crear("option", { value: n, textContent: n })));
  if (servicio) selector.value = servicio;
  // Con "Otro" aparece un campo para escribir qué necesitan
  const otro = crear("input", { name: "otro", autocomplete: "off", placeholder: "¿Qué necesitas? Por ejemplo: animación, podcast, un evento…" });
  const filaOtro = crear("label", { className: "cn-fila" }, [crear("span", { textContent: "¿Qué?:" }), otro]);
  const actualizarOtro = () => {
    const esOtro = selector.value === "Otro";
    filaOtro.hidden = !esOtro;
    otro.required = esOtro;
    if (esOtro && ventanas.has("contacto")) otro.focus();
  };
  selector.addEventListener("change", actualizarOtro);
  actualizarOtro();
  const formulario = crear("form", { className: "correo-nuevo" }, [
    crear("div", { className: "cn-fila" }, [crear("span", { textContent: "Para:" }), crear("span", { className: "cn-para", textContent: c.correo }), crear("button", { type: "button", className: "cn-copiar", textContent: "Copiar", onclick: copiarCorreo })]),
    crear("label", { className: "cn-fila" }, [crear("span", { textContent: "De:" }), crear("input", { name: "nombre", required: true, autocomplete: "name", placeholder: "Tu nombre" })]),
    crear("label", { className: "cn-fila" }, [crear("span", { textContent: "Asunto:" }), selector]),
    filaOtro,
    crear("textarea", { name: "mensaje", rows: 8, required: true, placeholder: `${c.antes}… cuéntame tu idea: fecha, lugar, estilo, referencias.` }),
  ]);
  const tema = () => {
    const d = new FormData(formulario);
    return d.get("servicio") === "Otro" ? d.get("otro") || "otra cosa" : d.get("servicio");
  };
  const mensaje = () => {
    const d = new FormData(formulario);
    return `Hola ${DATOS.nombre.split(" ")[0]}, soy ${d.get("nombre")}. Me interesa: ${tema()}.\n\n${d.get("mensaje")}`;
  };
  const porCorreo = () => {
    if (!formulario.reportValidity()) return;
    location.href = `mailto:${c.correo}?subject=${encodeURIComponent(`Proyecto: ${tema()}`)}&body=${encodeURIComponent(mensaje())}`;
  };
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const wa = numeroWhatsApp();
    if (wa) open(`https://wa.me/${wa}?text=${encodeURIComponent(mensaje())}`, "_blank", "noopener");
    else porCorreo();
  });
  // Como en Mail: las acciones van en la barra de herramientas y el envío principal queda a la derecha
  const enviar = crear("button", { type: "button", className: "boton principal boton-barra", dataset: { tip: "Se abrirá WhatsApp con tu mensaje" } }, [crear("span", { className: "boton-glifo", innerHTML: ICONO_ENVIAR }), "Enviar"]);
  enviar.addEventListener("click", () => formulario.requestSubmit());
  const correo = crear("button", { type: "button", className: "boton-redondo", "aria-label": "Enviar por correo", dataset: { tip: "Enviar por correo" }, innerHTML: ICONO_SOBRE, onclick: porCorreo });
  abrirVentana({
    id: "contacto",
    titulo: "Mensaje nuevo",
    origen,
    ancho: 600,
    alto: 520,
    clase: "ventana-correo",
    extra: crear("span", { className: "barra-acciones" }, [correo, enviar]),
    contenido: formulario,
  });
}

// "Obtener información" de un archivo del escritorio o del Finder
function abrirInfo(ic) {
  const nombre = $(".icono-nombre", ic).textContent;
  const img = ic.querySelector(".icono-foto img");
  const vista = img ? crear("img", { src: img.currentSrc || img.src, alt: "" }) : crear("span", { innerHTML: svgIcono(ic.iconoDoc || (ic.classList.contains("icono-carpeta") ? "carpeta" : "documento")) });
  abrirVentana({
    id: `info-${slug(nombre)}`,
    titulo: `Información de ${nombre}`,
    origen: ic,
    ancho: 300,
    alto: 456,
    clase: "ventana-info",
    contenido: crear("div", { className: "info" }, [
      crear("div", { className: "info-vista" }, [vista]),
      crear("h3", { textContent: nombre }),
      crear("dl", {}, ic.info.flatMap(([k, valor]) => [crear("dt", { textContent: k }), crear("dd", { textContent: valor })])),
      crear("div", { className: "acciones" }, [boton("Abrir", () => ic.abrir(), "principal")]),
    ]),
  });
}

// "Acerca de", como la ventana "Acerca de este Mac"
function abrirAcercaDe(origen) {
  const lugar = (DATOS.hero.etiqueta.split("·")[1] || "").trim();
  const anio = new Date().getFullYear();
  const datos = [
    ["Desde", lugar],
    ["Áreas", categorias().join(", ")],
    ["Correo", DATOS.contacto.correo],
    ["Portafolio", String(anio)],
  ].filter(([, valor]) => valor);
  abrirVentana({
    id: "acerca",
    titulo: "",
    origen,
    ancho: 330,
    alto: 440,
    clase: "ventana-acerca",
    controles: "cerrar",
    contenido: crear("div", { className: "acerca" }, [
      crear("div", { className: "acerca-foto" }, [imagenMini(DATOS.hero.foto)]),
      crear("h2", { textContent: DATOS.nombre }),
      crear("p", { className: "acerca-rol", textContent: DATOS.rol }),
      crear("dl", {}, datos.flatMap(([k, valor]) => [crear("dt", { textContent: k }), crear("dd", { textContent: valor })])),
      crear("div", { className: "acciones" }, [boton("Más información…", (e) => abrirSobre(e.currentTarget))]),
      crear("small", { textContent: `© ${anio} ${DATOS.nombre}. Todos los derechos reservados.` }),
    ]),
  });
}

function abrirPapelera(origen) {
  abrirVentana({
    id: "papelera",
    titulo: "Papelera",
    origen,
    ancho: 380,
    alto: 240,
    contenido: crear("div", { className: "papelera-vacia" }, [crear("p", { textContent: "La papelera está vacía." }), crear("p", { textContent: "Aquí no se bota ninguna idea ✶" })]),
  });
}
