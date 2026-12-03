/* Catálogo (premium y urban comparten este script).
   La página indica su zona y el destino de ficha vía data-attributes en <body>. */

const ZONA_PAGINA_CATALOGO = document.body.dataset.zonaPagina;
const FICHA_URL = document.body.dataset.fichaUrl;
const POR_PAGINA = 6;

const CATEGORIAS_CATALOGO = [
  { valor: 'camisetas', etiqueta: 'Camisetas' },
  { valor: 'pantalones', etiqueta: 'Pantalones' },
  { valor: 'sudaderas', etiqueta: 'Sudaderas' },
  { valor: 'chaquetas', etiqueta: 'Chaquetas' },
  { valor: 'calzado', etiqueta: 'Calzado' },
  { valor: 'vestidos', etiqueta: 'Vestidos' },
  { valor: 'accesorios', etiqueta: 'Accesorios' },
];

const TALLAS_ROPA = ['XS', 'S', 'M', 'L', 'XL'];
const TALLAS_CALZADO = ['38', '39', '40', '41', '42', '43', '44', '45'];
const TALLAS_ACCESORIOS = ['Única', 'S/M', 'L/XL'];

function tallasParaFiltro() {
  if (estado.categoria === 'calzado') return TALLAS_CALZADO;
  if (estado.categoria === 'accesorios') return TALLAS_ACCESORIOS;
  return TALLAS_ROPA;
}

const PALETA_COLOR = ZONA_PAGINA_CATALOGO === 'urban'
  ? [
    { nombre: 'Negro', hex: '#1A1A1A' },
    { nombre: 'Blanco', hex: '#FFFFFF' },
    { nombre: 'Naranja', hex: '#FF5A00' },
    { nombre: 'Gris', hex: '#8A8A8A' },
    { nombre: 'Gris oscuro', hex: '#3A3A3A' },
  ]
  : [
    { nombre: 'Crema', hex: '#F6F1E7' },
    { nombre: 'Marino', hex: '#14263F' },
    { nombre: 'Verde', hex: '#3F6B52' },
    { nombre: 'Beige', hex: '#B8A97E' },
    { nombre: 'Azul grisáceo', hex: '#CBD3E1' },
  ];

const productosZona = PRENDAS.filter((p) => p.zona === ZONA_PAGINA_CATALOGO);

const parametrosUrl = new URLSearchParams(location.search);
const estado = {
  busqueda: '',
  categoria: parametrosUrl.get('categoria') || null,
  tallas: new Set(),
  colores: new Set(),
  precioMin: 10,
  precioMax: 150,
  orden: 'novedades',
  pagina: 1,
};

function productosFiltrados() {
  const texto = estado.busqueda.trim().toLowerCase();
  return productosZona.filter((p) => {
    if (estado.categoria && p.categoria !== estado.categoria) return false;
    if (estado.tallas.size && !p.talla.some((t) => estado.tallas.has(t))) return false;
    if (estado.colores.size && !p.colores.some((c) => estado.colores.has(c))) return false;
    if (p.precio < estado.precioMin || p.precio > estado.precioMax) return false;
    if (texto && !p.nombre.toLowerCase().includes(texto)) return false;
    return true;
  });
}

function ordenarProductos(lista) {
  const copia = lista.slice();
  if (estado.orden === 'precio-asc') copia.sort((a, b) => a.precio - b.precio);
  else if (estado.orden === 'precio-desc') copia.sort((a, b) => b.precio - a.precio);
  else if (estado.orden === 'nombre') copia.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return copia;
}

/* ===== RENDER DE FILTROS ===== */
function renderCategorias() {
  const contenedor = document.querySelector('[data-filtro-categorias]');
  contenedor.innerHTML = CATEGORIAS_CATALOGO.map((c) => {
    const n = productosZona.filter((p) => p.categoria === c.valor).length;
    if (n === 0) return '';
    const activa = estado.categoria === c.valor;
    return `<li><button type="button" class="filtro-categorias__boton ${activa ? 'activa' : ''}" data-categoria="${c.valor}">${c.etiqueta}<span>${n}</span></button></li>`;
  }).join('');

  contenedor.querySelectorAll('[data-categoria]').forEach((boton) => {
    boton.addEventListener('click', () => {
      estado.categoria = estado.categoria === boton.dataset.categoria ? null : boton.dataset.categoria;
      estado.tallas.clear();
      estado.pagina = 1;
      render();
      renderTallas();
    });
  });
}

function renderTallas() {
  const contenedor = document.querySelector('[data-filtro-talla]');
  const lista = tallasParaFiltro();
  contenedor.innerHTML = lista.map((t) => `<button type="button" class="circulo-talla ${estado.tallas.has(t) ? 'talla--activa' : ''}" data-talla="${t}">${t}</button>`).join('');
  contenedor.querySelectorAll('[data-talla]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const t = boton.dataset.talla;
      estado.tallas.has(t) ? estado.tallas.delete(t) : estado.tallas.add(t);
      estado.pagina = 1;
      renderTallas();
      renderGrid(true);
    });
  });

  const enlaceQuitar = document.querySelector('[data-quitar-filtro-talla]');
  if (enlaceQuitar) {
    enlaceQuitar.hidden = estado.tallas.size === 0;
  }
}

function quitarFiltroTalla() {
  estado.tallas.clear();
  estado.pagina = 1;
  renderTallas();
  renderGrid(true);
}

function renderColores() {
  const contenedor = document.querySelector('[data-filtro-color]');
  contenedor.innerHTML = PALETA_COLOR.map((c) => `<button type="button" class="circulo-color ${estado.colores.has(c.nombre) ? 'color--activa' : ''}" data-color="${c.nombre}" style="background:${c.hex}" title="${c.nombre}" aria-label="${c.nombre}"></button>`).join('');
  contenedor.querySelectorAll('[data-color]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const c = boton.dataset.color;
      estado.colores.has(c) ? estado.colores.delete(c) : estado.colores.add(c);
      estado.pagina = 1;
      renderColores();
      renderGrid(true);
    });
  });
}

function inicializarSliderPrecio() {
  const inputMin = document.querySelector('[data-precio-min]');
  const inputMax = document.querySelector('[data-precio-max]');
  const relleno = document.querySelector('[data-precio-relleno]');
  const etiquetaMin = document.querySelector('[data-precio-min-label]');
  const etiquetaMax = document.querySelector('[data-precio-max-label]');
  const TOPE_MIN = Number(inputMin.min);
  const TOPE_MAX = Number(inputMax.max);

  function actualizar() {
    let min = Number(inputMin.value);
    let max = Number(inputMax.value);
    if (min > max - 5) { min = max - 5; inputMin.value = min; }
    estado.precioMin = min;
    estado.precioMax = max;
    const pctMin = ((min - TOPE_MIN) / (TOPE_MAX - TOPE_MIN)) * 100;
    const pctMax = ((max - TOPE_MIN) / (TOPE_MAX - TOPE_MIN)) * 100;
    relleno.style.left = pctMin + '%';
    relleno.style.right = (100 - pctMax) + '%';
    etiquetaMin.textContent = min + ' €';
    etiquetaMax.textContent = max + ' €';
  }

  inputMin.addEventListener('input', () => { actualizar(); estado.pagina = 1; renderGrid(false); });
  inputMax.addEventListener('input', () => { actualizar(); estado.pagina = 1; renderGrid(false); });
  actualizar();
}

/* ===== RENDER DE LA REJILLA ===== */
function tituloCatalogo() {
  const zonaTexto = ZONA_PAGINA_CATALOGO === 'urban' ? 'Urban' : 'Premium';
  const cat = CATEGORIAS_CATALOGO.find((c) => c.valor === estado.categoria);
  return (cat ? cat.etiqueta : 'Novedades') + ' · ' + zonaTexto;
}

function renderGrid(animarFlip) {
  const filtrados = ordenarProductos(productosFiltrados());
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  estado.pagina = Math.min(estado.pagina, totalPaginas);
  const inicio = (estado.pagina - 1) * POR_PAGINA;
  const visibles = filtrados.slice(inicio, inicio + POR_PAGINA);

  const contenedor = document.querySelector('[data-catalogo-rejilla]');
  const previas = new Map();
  if (animarFlip && window.gsap && !MOTION_REDUCIDO) {
    contenedor.querySelectorAll('[data-id]').forEach((el) => {
      previas.set(el.dataset.id, el.getBoundingClientRect());
    });
  }

  contenedor.innerHTML = visibles.length ? visibles.map((p) => `
    <article class="producto-tarjeta" data-id="${p.id}">
      <a href="${FICHA_URL}?id=${p.id}">
        <div class="producto-tarjeta__imagen" style="background:${p.colorFondo}">
          <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
        </div>
        <p class="producto-tarjeta__nombre">${p.nombre}</p>
        <p class="producto-tarjeta__precio">${p.precio.toFixed(2).replace('.', ',')} €</p>
      </a>
      <button type="button" class="boton boton--borde boton--ancho" data-anadir="${p.id}">Añadir a la cesta</button>
    </article>
  `).join('') : '<p class="catalogo__sin-resultados">No hemos encontrado artículos con esos filtros. Prueba a quitar alguno.</p>';

  document.querySelectorAll('[data-catalogo-titulo]').forEach((el) => { el.textContent = tituloCatalogo(); });
  document.querySelector('[data-catalogo-conteo]').textContent = `Mostrando ${visibles.length} de ${filtrados.length} artículos`;

  renderPaginacion(totalPaginas);

  if (window.gsap && !MOTION_REDUCIDO) {
    const nuevos = [];
    contenedor.querySelectorAll('[data-id]').forEach((el) => {
      const id = el.dataset.id;
      if (previas.has(id)) {
        const antes = previas.get(id);
        const ahora = el.getBoundingClientRect();
        const dx = antes.left - ahora.left;
        const dy = antes.top - ahora.top;
        if (dx || dy) gsap.fromTo(el, { x: dx, y: dy }, { x: 0, y: 0, duration: .5, ease: 'power2.out' });
      } else {
        nuevos.push(el);
      }
    });
    if (nuevos.length) gsap.from(nuevos, { opacity: 0, y: 24, duration: .5, stagger: .07, ease: 'power2.out' });
  }

  contenedor.querySelectorAll('[data-anadir]').forEach((boton) => {
    boton.addEventListener('click', (e) => {
      e.preventDefault();
      const producto = productosZona.find((p) => p.id === boton.dataset.anadir);
      abrirSelectorTalla(producto);
    });
  });
}

function renderPaginacion(total) {
  const contenedor = document.querySelector('[data-catalogo-paginacion]');
  if (total <= 1) { contenedor.innerHTML = ''; return; }
  let html = '';
  for (let i = 1; i <= total; i++) {
    html += `<button type="button" class="paginacion__circulo ${i === estado.pagina ? 'activo' : ''}" data-pagina="${i}">${i}</button>`;
  }
  contenedor.innerHTML = html;
  contenedor.querySelectorAll('[data-pagina]').forEach((boton) => {
    boton.addEventListener('click', () => {
      estado.pagina = Number(boton.dataset.pagina);
      renderGrid(true);
      document.querySelector('[data-catalogo-rejilla]').scrollIntoView({ behavior: MOTION_REDUCIDO ? 'auto' : 'smooth', block: 'start' });
    });
  });
}

function render() {
  renderCategorias();
  renderGrid(true);
}

/* ===== BUSCADOR ===== */
function inicializarBuscador() {
  const input = document.querySelector('[data-buscador]');
  if (!input) return;

  function aplicarBusqueda() {
    estado.busqueda = input.value;
    estado.pagina = 1;
    renderGrid(true);
  }

  input.addEventListener('input', aplicarBusqueda);

  const boton = document.querySelector('.buscador__boton');
  if (boton) boton.addEventListener('click', aplicarBusqueda);
}

/* ===== ORDEN ===== */
function inicializarOrden() {
  const select = document.querySelector('[data-catalogo-orden]');
  select.addEventListener('change', () => {
    estado.orden = select.value;
    renderGrid(true);
  });
}

/* ===== PANEL DE FILTROS DESPLEGABLE (móvil) ===== */
function inicializarFiltroMovil() {
  const boton = document.querySelector('[data-abrir-filtros]');
  const cuerpo = document.querySelector('.catalogo__cuerpo');
  if (!boton || !cuerpo) return;
  boton.addEventListener('click', () => {
    const abierto = cuerpo.classList.toggle('filtros-abiertos');
    boton.setAttribute('aria-expanded', String(abierto));
    boton.textContent = abierto ? 'Cerrar filtros' : 'Filtrar';
  });
}

/* ===== ANIMACIÓN DE ENTRADA EN SCROLL (primera carga) ===== */
function inicializarScrollReveal() {
  if (!window.gsap || !window.ScrollTrigger || MOTION_REDUCIDO) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.refresh();
}

renderTallas();
document.querySelector('[data-quitar-filtro-talla]')?.addEventListener('click', quitarFiltroTalla);
renderColores();
inicializarSliderPrecio();
inicializarBuscador();
inicializarOrden();
inicializarFiltroMovil();
render();
inicializarScrollReveal();
