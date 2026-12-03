/* Perfil: saludo, pedidos activos, carrito en vivo e historial. Sin backend. */

function formatoEuros(n) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

function renderSaludo() {
  const usuario = leerStorage('malcriado_usuario', null);
  document.querySelector('[data-perfil-nombre]').textContent = 'Hola, ' + (usuario ? usuario.nombre.split(' ')[0] : 'Gabriel');
}

function renderPedidosActivos() {
  const pedidos = leerPedidos().filter((p) => esEstadoActivo(p.estado));
  const contenedor = document.querySelector('[data-pedidos-activos]');

  if (pedidos.length === 0) {
    contenedor.innerHTML = '<p class="perfil__vacio">No tienes pedidos en curso.</p>';
    return;
  }

  contenedor.innerHTML = pedidos.map((p) => `
    <article class="tarjeta pedido-tarjeta">
      <div class="pedido-tarjeta__cabecera">
        <p class="pedido-tarjeta__codigo">Pedido #${escaparHTML(p.codigo)}</p>
        <span class="pildora-pedido ${p.estado === 'en-camino' ? 'pildora-pedido--verde' : 'pildora-pedido--beige'}">${ETIQUETA_ESTADO_PEDIDO[p.estado]}</span>
      </div>
      <p class="pedido-tarjeta__fecha">Realizado el ${escaparHTML(p.fecha)}</p>
      <div class="pedido-tarjeta__miniaturas">
        ${p.items.slice(0, 4).map((it) => `<span style="background:${escaparHTML(it.colorFondo)}"><img src="${escaparHTML(it.imagen)}" alt="${escaparHTML(it.nombre)}"></span>`).join('') || '<span style="background:#eee"></span>'}
      </div>
      <div class="pedido-tarjeta__pie">
        <span class="pedido-tarjeta__total">Total ${formatoEuros(p.total)}</span>
        <button type="button" class="boton boton--borde">Ver detalle</button>
      </div>
    </article>
  `).join('');
}

function renderCarrito() {
  const cesta = leerStorage(CESTA_CLAVE, []);
  const contenedor = document.querySelector('[data-perfil-carrito]');

  if (cesta.length === 0) {
    contenedor.innerHTML = '<p class="perfil__vacio">Tu cesta está vacía. <a href="catalogo.html" style="color:var(--color-acento);font-weight:600;">Ir al catálogo</a></p>';
    return;
  }

  const subtotal = cesta.reduce((s, i) => s + i.precio * i.cantidad, 0);

  contenedor.innerHTML = `
    <div class="tarjeta">
      ${cesta.map((item) => `
        <div class="perfil__carrito-item">
          <div class="perfil__carrito-item__imagen" style="background:${escaparHTML(item.colorFondo)}"><img src="${escaparHTML(item.imagen)}" alt="${escaparHTML(item.nombre)}"></div>
          <div class="perfil__carrito-item__info">
            <p class="perfil__carrito-item__nombre">${escaparHTML(item.nombre)}</p>
            <p class="perfil__carrito-item__detalle">Talla ${escaparHTML(item.talla)} · ${escaparHTML(item.cantidad)} ud.</p>
          </div>
          <span class="perfil__carrito-item__precio">${formatoEuros(item.precio * item.cantidad)}</span>
        </div>
      `).join('')}
      <div class="perfil__carrito-pie">
        <strong>Subtotal ${formatoEuros(subtotal)}</strong>
        <a href="cesta.html" class="boton boton--principal">Ir a la cesta</a>
      </div>
    </div>
  `;
}

function renderHistorial() {
  const pedidos = leerPedidos().filter((p) => !esEstadoActivo(p.estado));
  const cuerpo = document.querySelector('[data-historial-cuerpo]');

  if (pedidos.length === 0) {
    document.querySelector('[data-historial-vacio]').hidden = false;
    document.querySelector('[data-historial-tabla]').hidden = true;
    return;
  }

  cuerpo.innerHTML = pedidos.map((p) => `
    <tr>
      <td>#${escaparHTML(p.codigo)}</td>
      <td>${escaparHTML(p.fecha)}</td>
      <td>${formatoEuros(p.total)}</td>
      <td><span class="pildora-pedido ${p.estado === 'entregado' ? 'pildora-pedido--verde' : 'pildora-pedido--beige'}">${ETIQUETA_ESTADO_PEDIDO[p.estado]}</span></td>
      <td><a href="#" style="color:var(--color-acento);font-weight:600;">Ver</a></td>
    </tr>
  `).join('');
}

renderSaludo();
renderPedidosActivos();
renderCarrito();
renderHistorial();
