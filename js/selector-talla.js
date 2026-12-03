/* Panel "Elige tu talla" compartido (catálogo, Inicio "Lo más vendido", Ficha "Similares").
   Si la prenda solo tiene talla "Única" se añade directamente, sin abrir panel. */

let elementoModalTalla = null;
let productoModalTalla = null;
let tallaElegidaModal = null;

function textoGuiaTallas(producto) {
  if (producto.categoria === 'calzado') return '<p>Numeración europea. Si estás entre dos números, pide la talla grande.</p>';
  if (producto.categoria === 'accesorios') return '<p>S/M y L/XL son tallas ajustables: piensa en tu talla habitual de camiseta.</p>';
  return '<p>XS: 44-46 · S: 46-48 · M: 48-50 · L: 50-52 · XL: 52-54 (contorno de pecho en cm).</p>';
}

function construirModalTalla() {
  if (elementoModalTalla) return elementoModalTalla;

  const overlay = document.createElement('div');
  overlay.className = 'modal-talla-overlay';
  overlay.innerHTML = `
    <div class="modal-talla" role="dialog" aria-modal="true" aria-label="Elige tu talla">
      <button type="button" class="modal-talla__cerrar" data-cerrar-modal-talla aria-label="Cerrar">×</button>
      <div class="modal-talla__producto">
        <div class="modal-talla__imagen" data-modal-talla-imagen></div>
        <div>
          <p class="modal-talla__nombre" data-modal-talla-nombre></p>
          <p class="modal-talla__precio" data-modal-talla-precio></p>
        </div>
      </div>
      <p class="filtro__titulo" style="margin-top:20px;">Talla</p>
      <div class="circulos-talla" data-modal-talla-opciones></div>
      <button type="button" class="enlace-guia-tallas" data-guia-tallas>Guía de tallas</button>
      <div class="guia-tallas__texto" data-guia-tallas-texto hidden></div>
      <button type="button" class="boton boton--principal boton--ancho modal-talla__anadir" data-modal-talla-anadir disabled>Añadir a la cesta</button>
    </div>
  `;
  document.body.appendChild(overlay);
  elementoModalTalla = overlay;

  overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrarModalTalla(); });
  overlay.querySelector('[data-cerrar-modal-talla]').addEventListener('click', cerrarModalTalla);
  overlay.querySelector('[data-guia-tallas]').addEventListener('click', () => {
    const texto = overlay.querySelector('[data-guia-tallas-texto]');
    texto.hidden = !texto.hidden;
  });
  overlay.querySelector('[data-modal-talla-anadir]').addEventListener('click', () => {
    if (!tallaElegidaModal || !productoModalTalla) return;
    anadirACesta(productoModalTalla, { talla: tallaElegidaModal, color: productoModalTalla.colores[0], cantidad: 1 });
    cerrarModalTalla();
    mostrarAvisoFlotante('Añadido a la cesta · Talla ' + tallaElegidaModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('visible')) cerrarModalTalla();
  });

  return overlay;
}

function abrirSelectorTalla(producto) {
  if (producto.talla.length === 1 && producto.talla[0] === 'Única') {
    anadirACesta(producto, { talla: 'Única', color: producto.colores[0], cantidad: 1 });
    mostrarAvisoFlotante('Añadido a la cesta · Talla Única');
    return;
  }

  const overlay = construirModalTalla();
  productoModalTalla = producto;
  tallaElegidaModal = null;

  overlay.querySelector('[data-modal-talla-imagen]').style.background = producto.colorFondo;
  overlay.querySelector('[data-modal-talla-imagen]').innerHTML = `<img src="${producto.imagen}" alt="${producto.nombre}">`;
  overlay.querySelector('[data-modal-talla-nombre]').textContent = producto.nombre;
  overlay.querySelector('[data-modal-talla-precio]').textContent = producto.precio.toFixed(2).replace('.', ',') + ' €';

  const textoGuia = overlay.querySelector('[data-guia-tallas-texto]');
  textoGuia.innerHTML = textoGuiaTallas(producto);
  textoGuia.hidden = true;

  const tallasAgotadas = producto.tallasAgotadas || [];
  const contenedorTallas = overlay.querySelector('[data-modal-talla-opciones]');
  contenedorTallas.innerHTML = producto.talla.map((t) => {
    const agotada = tallasAgotadas.includes(t);
    return `<button type="button" class="circulo-talla ${agotada ? 'circulo-talla--agotada' : ''}" data-talla-modal="${t}" ${agotada ? 'disabled' : ''}>${t}</button>`;
  }).join('');

  contenedorTallas.querySelectorAll('[data-talla-modal]').forEach((boton) => {
    boton.addEventListener('click', () => {
      tallaElegidaModal = boton.dataset.tallaModal;
      contenedorTallas.querySelectorAll('.circulo-talla').forEach((b) => b.classList.remove('talla--activa'));
      boton.classList.add('talla--activa');
      overlay.querySelector('[data-modal-talla-anadir]').disabled = false;
    });
  });

  overlay.querySelector('[data-modal-talla-anadir]').disabled = true;

  overlay.classList.add('visible');
  document.body.classList.add('modal-talla-abierto');

  const panel = overlay.querySelector('.modal-talla');
  if (window.gsap && !MOTION_REDUCIDO) {
    const desdeAbajo = window.innerWidth <= 640;
    gsap.fromTo(panel,
      { opacity: 0, y: desdeAbajo ? 60 : 16 },
      { opacity: 1, y: 0, duration: .3, ease: 'power2.out' }
    );
  }
}

function cerrarModalTalla() {
  if (!elementoModalTalla || !elementoModalTalla.classList.contains('visible')) return;
  const overlay = elementoModalTalla;
  const panel = overlay.querySelector('.modal-talla');

  function terminar() {
    overlay.classList.remove('visible');
    document.body.classList.remove('modal-talla-abierto');
  }

  if (window.gsap && !MOTION_REDUCIDO) {
    const desdeAbajo = window.innerWidth <= 640;
    gsap.to(panel, { opacity: 0, y: desdeAbajo ? 60 : 16, duration: .2, ease: 'power1.in', onComplete: terminar });
  } else {
    terminar();
  }
}

/* ===== AVISO FLOTANTE (toast global, para tarjetas sin aviso propio) ===== */
function mostrarAvisoFlotante(texto) {
  let aviso = document.querySelector('.aviso-flotante');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.className = 'aviso-flotante';
    document.body.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add('visible');
  clearTimeout(aviso._temporizador);
  aviso._temporizador = setTimeout(() => aviso.classList.remove('visible'), 3000);
}
