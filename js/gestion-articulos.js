/* Gestión · Artículos y proveedores. Usa los artículos de datos.js que tienen ref de almacén. */

const ARTICULOS = PRENDAS.filter((p) => p.ref);

let filtroArticulos = 'todos';
let busquedaArticulos = '';
let filasPedido = [
  { articuloId: 'p1', cantidad: 40 },
  { articuloId: 'p11', cantidad: 25 },
];

function articulosFiltrados() {
  const texto = busquedaArticulos.trim().toLowerCase();
  return ARTICULOS.filter((a) => {
    if (filtroArticulos === 'bajo' && a.stock >= 10) return false;
    if (filtroArticulos === 'estanteria' && a.stock < 10) return false;
    if (texto && !a.nombre.toLowerCase().includes(texto) && !a.ref.toLowerCase().includes(texto)) return false;
    return true;
  });
}

function renderTablaArticulos() {
  document.querySelector('[data-articulos-cuerpo]').innerHTML = articulosFiltrados().map((a) => `
    <tr>
      <td>
        <div class="articulo__fila">
          <div class="articulo__imagen" style="background:${a.colorFondo}"><img src="${a.imagen}" alt="${a.nombre}"></div>
          <span class="articulo__nombre">${a.nombre}</span>
        </div>
      </td>
      <td>${a.ref}</td>
      <td>${a.localizacion}</td>
      <td>${a.precio.toFixed(2).replace('.', ',')} €</td>
      <td>
        <span class="pildora-stock ${a.stock < 10 ? 'pildora-stock--rojo' : 'pildora-stock--verde'}">${a.stock} uds.${a.stock < 10 ? ' · bajo' : ''}</span>
      </td>
      <td><a href="#" class="enlace-editar">Editar</a></td>
    </tr>
  `).join('');
}

function inicializarFiltrosArticulos() {
  document.querySelectorAll('[data-filtro-stock]').forEach((boton) => {
    boton.addEventListener('click', () => {
      document.querySelectorAll('[data-filtro-stock]').forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
      filtroArticulos = boton.dataset.filtroStock;
      renderTablaArticulos();
    });
  });

  document.querySelector('[data-buscador-articulos]').addEventListener('input', (e) => {
    busquedaArticulos = e.target.value;
    renderTablaArticulos();
  });
}

/* ===== PEDIDO A PROVEEDORES ===== */
function renderPedido() {
  document.querySelector('[data-pedido-filas]').innerHTML = filasPedido.map((fila, i) => `
    <div class="pedido__fila" data-fila="${i}">
      <select data-pedido-articulo>
        ${ARTICULOS.map((a) => `<option value="${a.id}" ${a.id === fila.articuloId ? 'selected' : ''}>${a.nombre}</option>`).join('')}
      </select>
      <input type="number" min="1" value="${fila.cantidad}" data-pedido-cantidad placeholder="Cantidad">
    </div>
  `).join('');

  document.querySelectorAll('[data-fila]').forEach((filaEl) => {
    const i = Number(filaEl.dataset.fila);
    filaEl.querySelector('[data-pedido-articulo]').addEventListener('change', (e) => {
      filasPedido[i].articuloId = e.target.value;
      renderTotalPedido();
    });
    filaEl.querySelector('[data-pedido-cantidad]').addEventListener('input', (e) => {
      filasPedido[i].cantidad = Number(e.target.value) || 0;
      renderTotalPedido();
    });
  });

  renderTotalPedido();
}

function renderTotalPedido() {
  const total = filasPedido.reduce((suma, fila) => {
    const articulo = ARTICULOS.find((a) => a.id === fila.articuloId);
    return suma + (articulo ? articulo.coste * fila.cantidad : 0);
  }, 0);
  document.querySelector('[data-pedido-total]').textContent = total.toFixed(2).replace('.', ',') + ' €';
}

function inicializarPedido() {
  document.querySelector('[data-pedido-anadir]').addEventListener('click', (e) => {
    e.preventDefault();
    filasPedido.push({ articuloId: ARTICULOS[0].id, cantidad: 1 });
    renderPedido();
    if (window.gsap && !MOTION_REDUCIDO) {
      const nueva = document.querySelector(`[data-fila="${filasPedido.length - 1}"]`);
      gsap.from(nueva, { opacity: 0, y: -10, duration: .3 });
    }
  });

  document.querySelector('[data-pedido-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    mostrarAviso('[data-aviso-pedido]');
  });

  document.querySelector('[data-pedido-borrador]').addEventListener('click', () => mostrarAviso('[data-aviso-borrador]'));
}

function mostrarAviso(selector) {
  const aviso = document.querySelector(selector);
  if (!aviso) return;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 3000);
}

function inicializarAnadirArticulo() {
  document.querySelector('[data-nuevo-articulo]').addEventListener('click', () => mostrarAviso('[data-aviso-nuevo]'));
}

renderTablaArticulos();
inicializarFiltrosArticulos();
renderPedido();
inicializarPedido();
inicializarAnadirArticulo();
