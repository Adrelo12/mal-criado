/* Lógica común a todas las páginas: localStorage, zona URBAN/PREMIUM, cesta y Lenis. */

/* ===== UTILIDADES LOCALSTORAGE ===== */
function leerStorage(clave, porDefecto) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : porDefecto;
  } catch (error) {
    return porDefecto;
  }
}

function guardarStorage(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    /* localStorage no disponible (privado/bloqueado): se ignora */
  }
}

/* Escapa texto antes de interpolarlo en innerHTML. Imprescindible para datos que
   vienen de localStorage (cesta, pedidos): alguien podría editarlos a mano en DevTools. */
function escaparHTML(texto) {
  const div = document.createElement('div');
  div.textContent = texto ?? '';
  return div.innerHTML;
}

/* ===== MOVIMIENTO REDUCIDO ===== */
const MOTION_REDUCIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== MÓVIL: animaciones más cortas y suaves ===== */
const ES_MOVIL = window.matchMedia('(max-width: 600px)').matches;

/* ===== LENIS (SCROLL SUAVE), salvo movimiento reducido ===== */
let lenis = null;
if (!MOTION_REDUCIDO && window.Lenis && window.gsap) {
  lenis = new Lenis();
  if (window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
  }
  gsap.ticker.add((tiempo) => lenis.raf(tiempo * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ===== SELECTOR DE ZONA (URBAN / PREMIUM) ===== */
const ZONA_CLAVE = 'malcriado_zona';

/* Catálogo y ficha viven en páginas separadas por zona: aquí el selector
   de la cabecera no reskinea la página, navega a su equivalente. */
const PAGINAS_POR_ZONA = {
  'catalogo.html': { propia: 'premium', otra: 'catalogo-urban.html' },
  'catalogo-urban.html': { propia: 'urban', otra: 'catalogo.html' },
  'ficha.html': { propia: 'premium', otra: 'catalogo-urban.html' },
  'ficha-urban.html': { propia: 'urban', otra: 'catalogo.html' },
};
const PAGINA_ACTUAL = location.pathname.split('/').pop() || 'index.html';
const ZONA_FIJA = PAGINAS_POR_ZONA[PAGINA_ACTUAL] || null;

function aplicarZona(zona) {
  document.body.classList.remove('zona-urban', 'zona-premium');
  document.body.classList.add('zona-' + zona);
  document.querySelectorAll('.selector-zona__boton').forEach((boton) => {
    boton.setAttribute('aria-pressed', boton.dataset.zona === zona ? 'true' : 'false');
  });
  // El catálogo premium y el urban son páginas distintas: los enlaces del menú
  // que apuntan a uno deben apuntar al otro cuando la zona activa cambia.
  document.querySelectorAll('a[href^="catalogo.html"], a[href^="catalogo-urban.html"]').forEach((a) => {
    const destino = zona === 'urban' ? 'catalogo-urban.html' : 'catalogo.html';
    a.setAttribute('href', a.getAttribute('href').replace(/^catalogo(-urban)?\.html/, destino));
  });
}

function inicializarSelectorZona() {
  aplicarZona(ZONA_FIJA ? ZONA_FIJA.propia : leerStorage(ZONA_CLAVE, 'premium'));
  if (ZONA_FIJA) guardarStorage(ZONA_CLAVE, ZONA_FIJA.propia);

  document.querySelectorAll('.selector-zona__boton').forEach((boton) => {
    boton.addEventListener('click', () => {
      const zona = boton.dataset.zona;
      if (ZONA_FIJA) {
        if (zona !== ZONA_FIJA.propia) window.location.href = ZONA_FIJA.otra;
        return;
      }
      aplicarZona(zona);
      guardarStorage(ZONA_CLAVE, zona);
      document.dispatchEvent(new CustomEvent('zonacambio', { detail: { zona } }));
    });
  });
}

inicializarSelectorZona();

/* ===== CESTA (compartida entre zonas) ===== */
const CESTA_CLAVE = 'malcriado_cesta';

function actualizarContadorCesta(animar) {
  const cesta = leerStorage(CESTA_CLAVE, []);
  const total = cesta.reduce((suma, item) => suma + (item.cantidad || 1), 0);
  document.querySelectorAll('[data-contador-cesta]').forEach((el) => {
    el.textContent = 'Cesta (' + total + ')';
    if (animar) {
      el.classList.remove('cabecera__icono--pulso');
      void el.offsetWidth; // reinicia la animación aunque se repita el mismo valor
      el.classList.add('cabecera__icono--pulso');
    }
  });
  document.querySelectorAll('[data-contador-burbuja]').forEach((el) => { el.textContent = total; });
}

function anadirACesta(producto, opciones) {
  const cesta = leerStorage(CESTA_CLAVE, []);
  const existente = cesta.find((item) => item.id === producto.id && item.talla === opciones.talla && item.color === opciones.color);
  if (existente) {
    existente.cantidad += opciones.cantidad;
  } else {
    cesta.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      colorFondo: producto.colorFondo,
      talla: opciones.talla,
      color: opciones.color,
      cantidad: opciones.cantidad,
    });
  }
  guardarStorage(CESTA_CLAVE, cesta);
  actualizarContadorCesta(true);
}

actualizarContadorCesta();

/* ===== MENÚ MÓVIL (hamburguesa a pantalla completa) ===== */
function inicializarMenuMovil() {
  const boton = document.querySelector('[data-menu-abrir]');
  const nav = document.querySelector('.cabecera__nav');
  const cerrar = document.querySelector('[data-menu-cerrar]');
  if (!boton || !nav) return;

  function abrirMenu() {
    nav.classList.add('menu-abierto');
    boton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-movil-abierto');
    cerrar?.focus();
  }

  function cerrarMenu() {
    nav.classList.remove('menu-abierto');
    boton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-movil-abierto');
    boton.focus();
  }

  boton.addEventListener('click', abrirMenu);
  cerrar?.addEventListener('click', cerrarMenu);
  nav.querySelectorAll('a').forEach((enlace) => enlace.addEventListener('click', cerrarMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('menu-abierto')) cerrarMenu();
  });
}

inicializarMenuMovil();

/* ===== ACCESO DE EMPLEADOS (simulación sin servidor) =====
   El "rol" vive en sessionStorage, legible y editable por cualquiera desde las
   herramientas de desarrollador. En un sitio real esto se protegería en el servidor
   (sesión PHP, cookie httpOnly, etc.), nunca con una comprobación en el JS del cliente. */
const ROL_CLAVE = 'malcriado_rol';

function protegerAccesoEmpleado() {
  if (!document.body.hasAttribute('data-requiere-rol-empleado')) return;
  if (sessionStorage.getItem(ROL_CLAVE) !== 'admin') {
    window.location.href = 'acceso.html?rol=empleado';
  }
}

function inicializarCerrarSesion() {
  const boton = document.querySelector('[data-cerrar-sesion]');
  if (!boton) return;
  boton.addEventListener('click', () => {
    sessionStorage.removeItem(ROL_CLAVE);
    window.location.href = 'index.html';
  });
}

protegerAccesoEmpleado();
inicializarCerrarSesion();

/* ===== ENLACE "MI PERFIL" ===== */
// Si ya hay una cuenta creada (registro.js), el icono lleva al perfil en vez de a Acceso.
if (leerStorage('malcriado_usuario', null)) {
  document.querySelectorAll('a[href="acceso.html"].cabecera__icono').forEach((a) => {
    a.setAttribute('href', 'perfil.html');
  });
}
