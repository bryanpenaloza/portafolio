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
    () =>
      // En el celular vertical se invita a girarlo para ver el escritorio de computador completo
      esCelular() && innerHeight > innerWidth
        ? aviso("Gira tu celular para ver el escritorio completo, como en un computador", { titulo: "Bienvenido a mi portafolio", icono: "finder", duracion: 8000 })
        : aviso(conMouse ? "Doble clic para abrir · espacio para la vista rápida · F3 para ver todas las ventanas" : "Toca un archivo para abrirlo · arrastra las ventanas desde su barra", { titulo: "Bienvenido a mi portafolio", duracion: 6500 }),
    1800
  );
});
