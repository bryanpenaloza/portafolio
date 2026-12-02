// =====================================================================
//  Inicio: arma el escritorio (oculto) y muestra el arranque y la pantalla de bloqueo
// =====================================================================

construirMenus();
construirDock();
construirEscritorio();
construirIOS();
document.fonts?.ready.then(() => ordenarEscritorio());
menuContextual();
reloj();
sacudirParaEncontrar();
tooltips();
if (brilloGuardado() < 100) aplicarBrillo(brilloGuardado());
document.body.classList.add("escritorio-activo");

// En un teléfono vertical, primero se invita a girarlo: así se ve el escritorio como fue diseñado
pedirHorizontal(() =>
  iniciarSesion(() => {
    // Si la dirección pide una ventana (p. ej. …/#contacto), se abre cuando ya se ve el escritorio
    setTimeout(abrirDesdeDireccion, 1100);
    const texto = esCelular()
      ? "Toca una app para abrirla · desliza hacia arriba para volver al inicio"
      : esTelefono()
        ? "Toca un archivo para abrirlo · gira el celular a vertical para ver la versión para celular"
        : conMouse
          ? "Doble clic para abrir · espacio para la vista rápida · F3 para ver todas las ventanas"
          : "Toca un archivo para abrirlo · arrastra las ventanas desde su barra";
    setTimeout(() => aviso(texto, { titulo: "Bienvenido a mi portafolio", duracion: 7000 }), 1800);
  })
);
