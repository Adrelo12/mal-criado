/* Ficha de artículo (premium y urban comparten este script). */

const ZONA_PAGINA_FICHA = document.body.dataset.zonaPagina;
const CATALOGO_URL = document.body.dataset.catalogoUrl;

const ETIQUETA_ANTETITULO = {
  camisetas: 'Camisas', pantalones: 'Pantalones', sudaderas: 'Sudaderas',
  chaquetas: 'Chaquetas', calzado: 'Calzado', vestidos: 'Vestidos', accesorios: 'Accesorios',
};
const ETIQUETA_MIGA = {
  camisetas: 'Camisetas', pantalones: 'Pantalones', sudaderas: 'Sudaderas',
  chaquetas: 'Chaquetas', calzado: 'Calzado', vestidos: 'Vestidos', accesorios: 'Accesorios',
};

const PALETA_COLOR_FICHA = ZONA_PAGINA_FICHA === 'urban'
  ? { Negro: '#1A1A1A', Blanco: '#FFFFFF', Naranja: '#FF5A00', Gris: '#8A8A8A', 'Gris oscuro': '#3A3A3A' }
  : { Crema: '#F6F1E7', Marino: '#14263F', Verde: '#3F6B52', Beige: '#B8A97E', 'Azul grisáceo': '#CBD3E1' };

// Fondos de miniatura "extra" para simular 4 fotos a partir de una sola ilustración.
const FONDOS_MINIATURA = ZONA_PAGINA_FICHA === 'urban'
  ? ['#D9D9D6', '#E4E1DC', '#D9D9D6', '#E4E1DC']
  : ['#E9E0CD', '#D2DDD4', '#CBD3E1', '#E9E0CD'];

const RESENAS = [
  { nombre: 'Marta G.', fecha: 'hace 2 semanas', estrellas: 5, texto: 'Muy buena calidad y el corte queda perfecto. Me ha encantado cómo combina con el resto de la colección.' },
  { nombre: 'Javier P.', fecha: 'hace 1 mes', estrellas: 4, texto: 'Buen tejido por el precio. Yo pediría una talla más si te gusta holgada.' },
  { nombre: 'Lucía R.', fecha: 'hace 2 meses', estrellas: 4, texto: 'El color es idéntico al de la foto y combina con todo.' },
];

const productosZona = PRENDAS.filter((p) => p.zona === ZONA_PAGINA_FICHA);
const idParam = new URLSearchParams(location.search).get('id');
const producto = productosZona.find((p) => p.id === idParam) || productosZona[0];

const estadoFicha = {
  talla: null,
  color: producto.colores[0],
  cantidad: 1,
};

function estrellas(valor) {
  const llenas = Math.round(valor);
  return `<span class="estrellas-llenas">${'★'.repeat(llenas)}</span><span class="estrellas-vacias">${'★'.repeat(5 - llenas)}</span>`;
}

function renderMigas() {
  const zonaTexto = ZONA_PAGINA_FICHA === 'urban' ? 'Urban' : 'Premium';
  document.querySelector('[data-migas]').innerHTML =
    `<a href="index.html">Inicio</a> / ${zonaTexto} / ${ETIQUETA_MIGA[producto.categoria]} / ${producto.nombre}`;
}

function renderGaleria() {
  const principal = document.querySelector('[data-galeria-principal]');
  const miniaturas = document.querySelector('[data-galeria-miniaturas]');

  function pintarPrincipal(fondo) {
    principal.style.background = fondo;
  }
  pintarPrincipal(producto.colorFondo);
  principal.innerHTML = `<img src="${producto.imagen}" alt="${producto.nombre}">`;

  miniaturas.innerHTML = FONDOS_MINIATURA.map((fondo, i) => `
    <button type="button" class="ficha__miniatura ${i === 0 ? 'activa' : ''}" data-fondo="${fondo}" style="background:${fondo}">
      <img src="${producto.imagen}" alt="">
    </button>
  `).join('');

  miniaturas.querySelectorAll('.ficha__miniatura').forEach((boton) => {
    boton.addEventListener('click', () => {
      miniaturas.querySelectorAll('.ficha__miniatura').forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
      if (window.gsap && !MOTION_REDUCIDO) {
        gsap.to(principal, {
          opacity: 0, duration: .15, onComplete: () => {
            pintarPrincipal(boton.dataset.fondo);
            gsap.to(principal, { opacity: 1, duration: .25 });
          },
        });
      } else {
        pintarPrincipal(boton.dataset.fondo);
      }
    });
  });
}

function renderInfo() {
  document.querySelector('[data-antetitulo]').textContent = (ZONA_PAGINA_FICHA === 'urban' ? 'URBAN · ' : 'PREMIUM · ') + ETIQUETA_ANTETITULO[producto.categoria].toUpperCase();
  document.querySelector('[data-titulo]').textContent = producto.nombre;
  document.querySelector('[data-estrellas]').innerHTML = `${estrellas(4.5)} <span>4,5 · 28 opiniones</span>`;
  document.querySelector('[data-precio]').textContent = producto.precio.toFixed(2).replace('.', ',') + ' €';
  document.querySelector('[data-descripcion]').textContent = producto.descripcion;

  const tallasAgotadas = producto.tallasAgotadas || [];
  const tallas = document.querySelector('[data-tallas]');
  tallas.innerHTML = producto.talla.map((t) => {
    const agotada = tallasAgotadas.includes(t);
    return `<button type="button" class="circulo-talla ${agotada ? 'circulo-talla--agotada' : ''} ${t === estadoFicha.talla ? 'talla--activa' : ''}" data-talla="${t}" ${agotada ? 'disabled' : ''}>${t}</button>`;
  }).join('');
  tallas.querySelectorAll('[data-talla]').forEach((boton) => {
    boton.addEventListener('click', () => {
      estadoFicha.talla = boton.dataset.talla;
      tallas.querySelectorAll('.circulo-talla').forEach((b) => b.classList.remove('talla--activa'));
      boton.classList.add('talla--activa');
      document.querySelector('[data-error-talla]').hidden = true;
    });
  });

  const colores = document.querySelector('[data-colores]');
  colores.innerHTML = producto.colores.map((c) => `<button type="button" class="circulo-color ${c === estadoFicha.color ? 'color--activa' : ''}" data-color="${c}" style="background:${PALETA_COLOR_FICHA[c]}" title="${c}" aria-label="${c}"></button>`).join('');
  colores.querySelectorAll('[data-color]').forEach((boton) => {
    boton.addEventListener('click', () => {
      estadoFicha.color = boton.dataset.color;
      colores.querySelectorAll('.circulo-color').forEach((b) => b.classList.remove('color--activa'));
      boton.classList.add('color--activa');
    });
  });

  document.querySelector('[data-cantidad]').textContent = estadoFicha.cantidad;
  document.querySelector('[data-cantidad-menos]').addEventListener('click', () => {
    estadoFicha.cantidad = Math.max(1, estadoFicha.cantidad - 1);
    document.querySelector('[data-cantidad]').textContent = estadoFicha.cantidad;
  });
  document.querySelector('[data-cantidad-mas]').addEventListener('click', () => {
    estadoFicha.cantidad += 1;
    document.querySelector('[data-cantidad]').textContent = estadoFicha.cantidad;
  });

  document.querySelector('[data-probar-outfit]').href = 'outfit.html?prenda=' + producto.id;

  document.querySelector('[data-anadir-cesta]').addEventListener('click', () => {
    if (!estadoFicha.talla) {
      const tallasEl = document.querySelector('[data-tallas]');
      document.querySelector('[data-error-talla]').hidden = false;
      if (window.gsap && !MOTION_REDUCIDO) {
        gsap.fromTo(tallasEl, { x: -6 }, { x: 0, duration: .4, ease: 'elastic.out(1, .4)' });
      }
      return;
    }
    anadirACesta(producto, { talla: estadoFicha.talla, color: estadoFicha.color, cantidad: estadoFicha.cantidad });
    mostrarAvisoFicha();
  });
}

function mostrarAvisoFicha() {
  const aviso = document.querySelector('[data-aviso-ficha]');
  aviso.textContent = 'Añadido a la cesta · Talla ' + estadoFicha.talla;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 3000);
}

/* ===== ACORDEONES ===== */
function inicializarAcordeones() {
  document.querySelectorAll('.acordeon').forEach((acordeon) => {
    const cabecera = acordeon.querySelector('.acordeon__cabecera');
    const contenido = acordeon.querySelector('.acordeon__contenido');
    cabecera.addEventListener('click', () => {
      const abrir = !acordeon.classList.contains('abierto');
      acordeon.classList.toggle('abierto', abrir);
      if (window.gsap && !MOTION_REDUCIDO) {
        gsap.to(contenido, { height: abrir ? contenido.scrollHeight : 0, duration: .3, ease: 'power2.out' });
      } else {
        contenido.style.height = abrir ? 'auto' : '0';
      }
    });
  });
}

/* ===== OPINIONES ===== */
function renderResenas() {
  document.querySelector('[data-resenas-nota]').textContent = '4,5';
  document.querySelector('[data-resenas-estrellas]').innerHTML = estrellas(4.5);
  document.querySelector('[data-resenas-lista]').innerHTML = RESENAS.map((r) => `
    <article class="tarjeta resena">
      <div class="resena__avatar"></div>
      <div>
        <p class="resena__nombre">${r.nombre}<span class="resena__estrellas">${estrellas(r.estrellas)}</span></p>
        <p class="resena__fecha">${r.fecha}</p>
        <p class="resena__texto">${r.texto}</p>
      </div>
    </article>
  `).join('');
}

/* ===== ARTÍCULOS SIMILARES ===== */
function renderSimilares() {
  const similares = productosZona.filter((p) => p.id !== producto.id).slice(0, 4);
  const contenedor = document.querySelector('[data-similares]');
  contenedor.innerHTML = similares.map((p) => `
    <article class="producto-tarjeta" data-id="${p.id}">
      <a href="${location.pathname.split('/').pop()}?id=${p.id}">
        <div class="producto-tarjeta__imagen" style="background:${p.colorFondo}">
          <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
        </div>
        <p class="producto-tarjeta__nombre">${p.nombre}</p>
        <p class="producto-tarjeta__precio">${p.precio.toFixed(2).replace('.', ',')} €</p>
      </a>
      <button type="button" class="boton boton--borde boton--ancho" data-anadir-similar="${p.id}">Añadir a la cesta</button>
    </article>
  `).join('');

  contenedor.querySelectorAll('[data-anadir-similar]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const p = similares.find((s) => s.id === boton.dataset.anadirSimilar);
      abrirSelectorTalla(p);
    });
  });
}

/* ===== ANIMACIONES DE SCROLL ===== */
function inicializarScrollReveal() {
  if (!window.gsap || !window.ScrollTrigger || MOTION_REDUCIDO) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.resena', { opacity: 0, y: ES_MOVIL ? 14 : 24, duration: ES_MOVIL ? .35 : .5, stagger: ES_MOVIL ? .06 : .12, ease: 'power2.out', scrollTrigger: { trigger: '.opiniones__lista', start: 'top 85%' } });
  gsap.from('.similares__rejilla .producto-tarjeta', { opacity: 0, y: ES_MOVIL ? 14 : 24, duration: ES_MOVIL ? .35 : .5, stagger: ES_MOVIL ? .05 : .1, ease: 'power2.out', scrollTrigger: { trigger: '.similares__rejilla', start: 'top 85%' } });
}

renderMigas();
renderGaleria();
renderInfo();
inicializarAcordeones();
renderResenas();
renderSimilares();
inicializarScrollReveal();
