/* Página Acceso: selector de zona en el registro y formularios de maqueta (sin backend). */

/* ===== SIMULACIÓN DE ACCESO DE EMPLEADOS =====
   No hay servidor: esto es solo una demo visual con credenciales fijas en el JS,
   visibles para cualquiera que abra las herramientas de desarrollador. Nunca se haría
   así en un sitio real: la contraseña se comprobaría en el servidor (ej. PHP con
   password_hash()/password_verify()) y la sesión viviría ahí, no en sessionStorage. */
const CREDENCIALES_DEMO_EMPLEADO = { correo: 'admin@malcriado.es', contrasena: 'Demo2026' };

function modoEmpleado() {
  return new URLSearchParams(location.search).get('rol') === 'empleado';
}

function aplicarModoEmpleado() {
  if (!modoEmpleado()) return;
  const titulo = document.querySelector('[data-titulo-login]');
  if (titulo) titulo.textContent = 'Acceso empleados';
  const tarjetaRegistro = document.querySelector('[data-tarjeta-registro]');
  if (tarjetaRegistro) tarjetaRegistro.hidden = true;
  document.querySelector('.acceso__rejilla')?.classList.add('acceso__rejilla--sola');
  const nota = document.querySelector('[data-nota-demo]');
  if (nota) nota.hidden = false;
}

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
      const correo = document.querySelector('#login-correo').value.trim().toLowerCase();
      const contrasena = document.querySelector('#login-contrasena').value.trim();

      if (correo === CREDENCIALES_DEMO_EMPLEADO.correo && contrasena === CREDENCIALES_DEMO_EMPLEADO.contrasena) {
        // Simulación: en un sitio real esta comprobación y la sesión vivirían en el servidor.
        sessionStorage.setItem('malcriado_rol', 'admin');
        mostrarAviso('[data-aviso-login]');
        setTimeout(() => { window.location.href = 'gestion-turnos.html'; }, 1200);
        return;
      }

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

aplicarModoEmpleado();
inicializarSelectorZonaRegistro();
inicializarFormularios();
