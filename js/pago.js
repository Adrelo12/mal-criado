/* Finalizar compra: resumen en vivo, método de envío/pago y validación básica.
   Los datos de tarjeta no se guardan nunca en localStorage ni se envían a ningún sitio: es una demo. */

const ENVIOS = {
  estandar: { nombre: 'Envío estándar', precio: 3.90 },
  expres: { nombre: 'Envío exprés', precio: 6.90 },
  tienda: { nombre: 'Recogida en tienda', precio: 0 },
};

let metodoEnvio = 'estandar';
let metodoPago = 'tarjeta';

function formatoEuros(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

function tieneDescuentoDonacion() {
  return !!leerStorage('malcriado_descuento_donacion', null);
}

function renderResumen() {
  const cesta = leerStorage(CESTA_CLAVE, []);
  const contenedor = document.querySelector('[data-pago-articulos]');

  if (cesta.length === 0) {
    document.querySelector('[data-pago-vacio]').hidden = false;
    document.querySelector('[data-pago-cuerpo]').hidden = true;
    return;
  }

  contenedor.innerHTML = cesta.map((item) => {
    const nombre = escaparHTML(item.nombre);
    const imagen = escaparHTML(item.imagen);
    const colorFondo = escaparHTML(item.colorFondo);
    const talla = escaparHTML(item.talla);
    const cantidad = escaparHTML(item.cantidad);
    return `
    <div class="pago__articulo">
      <div class="pago__articulo__imagen" style="background:${colorFondo}"><img src="${imagen}" alt="${nombre}"></div>
      <div class="pago__articulo__info">
        <p class="pago__articulo__nombre">${nombre}</p>
        <p class="pago__articulo__cantidad">Talla ${talla} · Cantidad ${cantidad}</p>
      </div>
      <span class="pago__articulo__precio">${formatoEuros(item.precio * item.cantidad)}</span>
    </div>
    `;
  }).join('');

  const subtotal = cesta.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const envio = ENVIOS[metodoEnvio].precio;
  const descuentoDonacion = tieneDescuentoDonacion() ? subtotal * 0.10 : 0;
  const total = Math.max(0, subtotal + envio - descuentoDonacion);

  document.querySelector('[data-pago-subtotal]').textContent = formatoEuros(subtotal);
  document.querySelector('[data-pago-envio-nombre]').textContent = ENVIOS[metodoEnvio].nombre;
  document.querySelector('[data-pago-envio]').textContent = envio === 0 ? 'Gratis' : formatoEuros(envio);

  const filaDonacion = document.querySelector('[data-pago-donacion-fila]');
  if (descuentoDonacion > 0) {
    filaDonacion.hidden = false;
    document.querySelector('[data-pago-donacion]').textContent = '−' + formatoEuros(descuentoDonacion);
  } else {
    filaDonacion.hidden = true;
  }

  document.querySelector('[data-pago-total]').textContent = formatoEuros(total);
  document.querySelector('[data-pago-boton-importe]').textContent = formatoEuros(total);

  return total;
}

/* ===== MÉTODO DE ENVÍO ===== */
function inicializarMetodoEnvio() {
  document.querySelectorAll('[data-opcion-envio]').forEach((opcion) => {
    opcion.addEventListener('click', () => {
      document.querySelectorAll('[data-opcion-envio]').forEach((o) => {
        o.classList.remove('activa');
        o.querySelector('input').checked = false;
      });
      opcion.classList.add('activa');
      opcion.querySelector('input').checked = true;
      metodoEnvio = opcion.dataset.opcionEnvio;
      renderResumen();
    });
  });
}

/* ===== MÉTODO DE PAGO ===== */
function inicializarMetodoPago() {
  const camposTarjeta = document.querySelector('[data-campos-tarjeta]');
  document.querySelectorAll('[data-metodo-pago]').forEach((boton) => {
    boton.addEventListener('click', () => {
      document.querySelectorAll('[data-metodo-pago]').forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
      metodoPago = boton.dataset.metodoPago;
      const mostrar = metodoPago === 'tarjeta';
      if (window.gsap && !MOTION_REDUCIDO) {
        gsap.to(camposTarjeta, { height: mostrar ? camposTarjeta.scrollHeight : 0, opacity: mostrar ? 1 : 0, duration: .3, ease: 'power2.out' });
      } else {
        camposTarjeta.style.height = mostrar ? 'auto' : '0';
        camposTarjeta.style.opacity = mostrar ? 1 : 0;
      }
    });
  });
}

/* ===== FORMATO DEL NÚMERO DE TARJETA ===== */
function inicializarCampoTarjeta() {
  const input = document.querySelector('[data-tarjeta-numero]');
  input.addEventListener('input', () => {
    const digitos = input.value.replace(/\D/g, '').slice(0, 16);
    input.value = digitos.replace(/(.{4})/g, '$1 ').trim();
  });

  document.querySelector('[data-tarjeta-caducidad]').addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + ' / ' + v.slice(2);
    e.target.value = v;
  });

  document.querySelector('[data-tarjeta-cvv]').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
  });
}

/* ===== VALIDACIÓN Y PAGO ===== */
function mostrarError(selector, mensaje) {
  const el = document.querySelector(selector);
  el.textContent = mensaje;
}

function validar() {
  let ok = true;
  mostrarError('[data-error-envio]', '');
  mostrarError('[data-error-pago]', '');

  const obligatorios = document.querySelectorAll('[data-envio-form] [required]');
  obligatorios.forEach((campo) => { if (!campo.value.trim()) ok = false; });

  const cp = document.querySelector('[data-envio-cp]').value.trim();
  if (!/^\d{5}$/.test(cp)) {
    mostrarError('[data-error-envio]', 'Revisa los datos de envío: todos los campos son obligatorios y el código postal debe tener 5 cifras.');
    ok = false;
  } else if (!ok) {
    mostrarError('[data-error-envio]', 'Revisa los datos de envío: todos los campos son obligatorios.');
  }

  if (metodoPago === 'tarjeta') {
    const numero = document.querySelector('[data-tarjeta-numero]').value.replace(/\s/g, '');
    const caducidad = document.querySelector('[data-tarjeta-caducidad]').value;
    const cvv = document.querySelector('[data-tarjeta-cvv]').value;
    if (!/^\d{16}$/.test(numero) || !/^\d{2} \/ \d{2}$/.test(caducidad) || !/^\d{3}$/.test(cvv)) {
      mostrarError('[data-error-pago]', 'Revisa los datos de la tarjeta: 16 dígitos, caducidad MM/AA y CVV de 3 cifras.');
      ok = false;
    }
  }

  if (!document.querySelector('[data-aceptar-condiciones]').checked) {
    mostrarError('[data-error-pago]', 'Debes aceptar las condiciones de compra.');
    ok = false;
  }

  return ok;
}

function procesarPago(e) {
  e.preventDefault();
  if (!validar()) return;

  const cesta = leerStorage(CESTA_CLAVE, []);
  const total = renderResumen();
  crearPedidoDesdeCesta(cesta, total);

  // Los datos de tarjeta nunca se guardaron: solo se vacían del formulario por higiene visual.
  ['[data-tarjeta-numero]', '[data-tarjeta-titular]', '[data-tarjeta-caducidad]', '[data-tarjeta-cvv]'].forEach((sel) => {
    const campo = document.querySelector(sel);
    if (campo) campo.value = '';
  });

  guardarStorage(CESTA_CLAVE, []);
  window.location.href = 'perfil.html';
}

renderResumen();
inicializarMetodoEnvio();
inicializarMetodoPago();
inicializarCampoTarjeta();
document.querySelector('[data-pago-form]').addEventListener('submit', procesarPago);
