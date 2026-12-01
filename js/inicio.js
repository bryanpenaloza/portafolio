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

iniciarSesion(() => {
  // Si la dirección pide una ventana (p. ej. …/#contacto), se abre cuando ya se ve el escritorio
  setTimeout(abrirDesdeDireccion, 1100);
  setTimeout(
    () => aviso(conMouse ? "Doble clic para abrir · espacio para la vista rápida · F3 para ver todas las ventanas" : "Toca una app para abrirla · desliza hacia arriba para volver al inicio", { titulo: "Bienvenido a mi portafolio", duracion: 6500 }),
    1800
  );
});
