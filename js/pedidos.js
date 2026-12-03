/* Pedidos del cliente: compartido entre pago.html y perfil.html. Sin backend. */

const PEDIDOS_CLAVE = 'malcriado_pedidos';

const PEDIDOS_SEMILLA = [
  { codigo: 'MC-20418', fecha: '12 nov 2026', total: 129.70, estado: 'en-camino', items: [
    { nombre: 'Camisa Oxford Corona', imagen: 'assets/prendas/premium/camisa.svg', colorFondo: '#E9E0CD' },
    { nombre: 'Pantalón Sastre Bruma', imagen: 'assets/prendas/premium/pantalon.svg', colorFondo: '#D2DDD4' },
    { nombre: 'Blazer Mar Azul', imagen: 'assets/prendas/premium/blazer.svg', colorFondo: '#E9E0CD' },
  ] },
  { codigo: 'MC-20391', fecha: '4 nov 2026', total: 49.90, estado: 'preparando', items: [
    { nombre: 'Pantalón Sastre Bruma', imagen: 'assets/prendas/premium/pantalon.svg', colorFondo: '#D2DDD4' },
    { nombre: 'Vestido Midi Noble', imagen: 'assets/prendas/premium/vestido.svg', colorFondo: '#CBD3E1' },
    { nombre: 'Gorra Corona Premium', imagen: 'assets/prendas/premium/gorra.svg', colorFondo: '#D2DDD4' },
  ] },
  { codigo: 'MC-20310', fecha: '28 oct 2026', total: 64.90, estado: 'entregado', items: [] },
  { codigo: 'MC-20144', fecha: '9 oct 2026', total: 39.90, estado: 'entregado', items: [] },
  { codigo: 'MC-19982', fecha: '21 sep 2026', total: 118.80, estado: 'devuelto', items: [] },
];

function leerPedidos() {
  return leerStorage(PEDIDOS_CLAVE, null) || PEDIDOS_SEMILLA;
}

function guardarPedidos(pedidos) {
  guardarStorage(PEDIDOS_CLAVE, pedidos);
}

function crearPedidoDesdeCesta(cesta, total) {
  const codigo = 'MC-' + Math.floor(10000 + Math.random() * 90000);
  const pedido = {
    codigo,
    fecha: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', ''),
    total,
    estado: 'preparando',
    items: cesta.map((item) => ({ nombre: item.nombre, imagen: item.imagen, colorFondo: item.colorFondo })),
  };
  const pedidos = leerPedidos();
  pedidos.unshift(pedido);
  guardarPedidos(pedidos);
  return pedido;
}

const ETIQUETA_ESTADO_PEDIDO = {
  'en-camino': 'En camino',
  preparando: 'Preparando',
  entregado: 'Entregado',
  devuelto: 'Devuelto',
};

function esEstadoActivo(estado) {
  return estado === 'en-camino' || estado === 'preparando';
}
