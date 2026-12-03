/* Registro: validación en el navegador. La contraseña nunca se guarda. */

function mostrarErrorCampo(selector, mensaje) {
  const el = document.querySelector(selector);
  if (el) el.textContent = mensaje;
}

function validarRegistro() {
  let ok = true;
  document.querySelectorAll('.campo__error').forEach((el) => { el.textContent = ''; });

  const nombre = document.querySelector('[data-campo-nombre]');
  if (!nombre.value.trim()) {
    mostrarErrorCampo('[data-error-nombre]', 'Escribe tu nombre completo.');
    ok = false;
  }

  const correo = document.querySelector('[data-campo-correo]');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim())) {
    mostrarErrorCampo('[data-error-correo]', 'Escribe un correo electrónico válido.');
    ok = false;
  }

  const contrasena = document.querySelector('[data-campo-contrasena]');
  if (contrasena.value.length < 8) {
    mostrarErrorCampo('[data-error-contrasena]', 'La contraseña debe tener al menos 8 caracteres.');
    ok = false;
  }

  const repetir = document.querySelector('[data-campo-repetir]');
  if (repetir.value !== contrasena.value || !repetir.value) {
    mostrarErrorCampo('[data-error-repetir]', 'Las contraseñas no coinciden.');
    ok = false;
  }

  if (!document.querySelector('[data-campo-condiciones]').checked) {
    mostrarErrorCampo('[data-error-condiciones]', 'Debes aceptar las condiciones y la política de privacidad.');
    ok = false;
  }

  return ok;
}

function inicializarRegistro() {
  document.querySelector('[data-form-registro]').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validarRegistro()) return;

    guardarStorage('malcriado_usuario', {
      nombre: document.querySelector('[data-campo-nombre]').value.trim(),
      correo: document.querySelector('[data-campo-correo]').value.trim(),
    });

    const aviso = document.querySelector('[data-aviso-registro]');
    aviso.classList.add('visible');
    setTimeout(() => { window.location.href = 'perfil.html'; }, 1000);
  });
}

function inicializarAnimacionIlustracion() {
  if (!window.gsap || MOTION_REDUCIDO) return;
  gsap.from('.registro__ilustracion img', { opacity: 0, scale: .85, duration: .6, ease: 'back.out(1.6)' });
  gsap.from('.registro__puntos li', { opacity: 0, x: 14, duration: .4, stagger: .12, delay: .2, ease: 'power2.out' });
}

inicializarRegistro();
inicializarAnimacionIlustracion();
