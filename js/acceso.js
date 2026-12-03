/* Página Acceso: selector de zona en el registro y formularios de maqueta (sin backend). */

function inicializarSelectorZonaRegistro() {
  const botones = document.querySelectorAll('[data-zona-registro]');
  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      botones.forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
    });
  });
}

function mostrarAviso(selector) {
  const aviso = document.querySelector(selector);
  if (!aviso) return;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 4000);
}

function inicializarFormularios() {
  const formLogin = document.querySelector('[data-form-login]');
  if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
      e.preventDefault();
      mostrarAviso('[data-aviso-login]');
      setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    });
  }

  const formRegistro = document.querySelector('[data-form-registro]');
  if (formRegistro) {
    formRegistro.addEventListener('submit', (e) => {
      e.preventDefault();
      const zonaElegida = document.querySelector('[data-zona-registro].activa').dataset.zonaRegistro;
      guardarStorage('malcriado_zona', zonaElegida);
      mostrarAviso('[data-aviso-registro]');
      setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    });
  }

  const botonGoogle = document.querySelector('[data-boton-google]');
  if (botonGoogle) {
    botonGoogle.addEventListener('click', () => mostrarAviso('[data-aviso-google]'));
  }
}

inicializarSelectorZonaRegistro();
inicializarFormularios();
