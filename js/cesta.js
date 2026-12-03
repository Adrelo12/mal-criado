/* Página Cesta: lista editable + resumen del pedido. Todo vive en localStorage. */

const ENVIO = 3.90;
const CODIGO_VALIDO = 'MALCRIADO10';
let descuentoCodigo = 0;

function formatoEuros(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

function tieneDescuentoDonacion() {
  return !!leerStorage('malcriado_descuento_donacion', null);
}

function renderCesta() {
  const cesta = leerStorage(CESTA_CLAVE, []);
  const contenedor = document.querySelector('[data-cesta-lista]');
  const vacia = document.querySelector('[data-cesta-vacia]');
  const resumen = document.querySelector('[data-cesta-resumen]');

  document.querySelector('[data-cesta-conteo]').textContent =
    cesta.reduce((s, i) => s + i.cantidad, 0) + ' artículos';

  if (cesta.length === 0) {
    contenedor.innerHTML = '';
    vacia.hidden = false;
    resumen.hidden = true;
    return;
  }

  vacia.hidden = true;
  resumen.hidden = false;

  contenedor.innerHTML = cesta.map((item, indice) => {
    const nombre = escaparHTML(item.nombre);
    const imagen = escaparHTML(item.imagen);
    const colorFondo = escaparHTML(item.colorFondo);
    const talla = escaparHTML(item.talla);
    const color = escaparHTML(item.color);
    return `
    <article class="tarjeta cesta__item" data-indice="${indice}">
      <div class="cesta__item__imagen" style="background:${colorFondo}">
        <img src="${imagen}" alt="${nombre}">
      </div>
      <div class="cesta__item__info">
        <p class="cesta__item__nombre">${nombre}</p>
        <p class="cesta__item__detalle">Talla ${talla} · ${color}</p>
        <p class="cesta__item__unidad">Precio unidad ${formatoEuros(item.precio)}</p>
      </div>
      <div class="selector-cantidad">
        <button type="button" data-cantidad-menos>−</button>
        <span>${escaparHTML(item.cantidad)}</span>
        <button type="button" data-cantidad-mas>+</button>
      </div>
      <p class="cesta__item__precio">${formatoEuros(item.precio * item.cantidad)}</p>
      <button type="button" class="cesta__item__borrar" data-borrar aria-label="Quitar artículo">
        <svg class="cesta__item__papelera" viewBox="0 0 24 24"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0 1 13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-13"/></svg>
      </button>
    </article>
    `;
  }).join('');

  contenedor.querySelectorAll('[data-indice]').forEach((fila) => {
    const indice = Number(fila.dataset.indice);
    fila.querySelector('[data-cantidad-menos]').addEventListener('click', () => cambiarCantidad(indice, -1));
    fila.querySelector('[data-cantidad-mas]').addEventListener('click', () => cambiarCantidad(indice, 1));
    fila.querySelector('[data-borrar]').addEventListener('click', () => borrarLinea(fila, indice));
  });

  renderResumen(cesta);
}

function cambiarCantidad(indice, delta) {
  const cesta = leerStorage(CESTA_CLAVE, []);
  cesta[indice].cantidad = Math.max(1, cesta[indice].cantidad + delta);
  guardarStorage(CESTA_CLAVE, cesta);
  renderCesta();
  actualizarContadorCesta(true);
}

function borrarLinea(fila, indice) {
  const terminar = () => {
    const cesta = leerStorage(CESTA_CLAVE, []);
    cesta.splice(indice, 1);
    guardarStorage(CESTA_CLAVE, cesta);
    renderCesta();
    actualizarContadorCesta(true);
  };
  if (window.gsap && !MOTION_REDUCIDO) {
    gsap.to(fila, {
      height: 0, opacity: 0, padding: 0, marginBottom: 0, duration: .35, ease: 'power2.in', onComplete: terminar,
    });
  } else {
    terminar();
  }
}

function renderResumen(cesta) {
  const subtotal = cesta.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const descuentoDonacion = tieneDescuentoDonacion() ? subtotal * 0.10 : 0;
  const total = Math.max(0, subtotal + ENVIO - descuentoDonacion - descuentoCodigo);

  document.querySelector('[data-resumen-subtotal]').textContent = formatoEuros(subtotal);
  document.querySelector('[data-resumen-envio]').textContent = formatoEuros(ENVIO);

  const filaDonacion = document.querySelector('[data-resumen-donacion-fila]');
  if (descuentoDonacion > 0) {
    filaDonacion.hidden = false;
    document.querySelector('[data-resumen-donacion]').textContent = '−' + formatoEuros(descuentoDonacion);
  } else {
    filaDonacion.hidden = true;
  }

  const filaCodigo = document.querySelector('[data-resumen-codigo-fila]');
  if (descuentoCodigo > 0) {
    filaCodigo.hidden = false;
    document.querySelector('[data-resumen-codigo-importe]').textContent = '−' + formatoEuros(descuentoCodigo);
  } else {
    filaCodigo.hidden = true;
  }

  document.querySelector('[data-resumen-total]').textContent = formatoEuros(total);
}

function inicializarCodigo() {
  const input = document.querySelector('[data-codigo-input]');
  const mensaje = document.querySelector('[data-codigo-mensaje]');
  document.querySelector('[data-codigo-aplicar]').addEventListener('click', () => {
    const valor = input.value.trim().toUpperCase();
    if (!valor) return;
    if (valor === CODIGO_VALIDO) {
      descuentoCodigo = 10;
      mensaje.textContent = 'Código aplicado: 10 € de descuento.';
      mensaje.style.color = 'var(--color-acento)';
    } else {
      descuentoCodigo = 0;
      mensaje.textContent = 'Código no válido.';
      mensaje.style.color = '#B23B3B';
    }
    renderResumen(leerStorage(CESTA_CLAVE, []));
  });
}

renderCesta();
inicializarCodigo();
