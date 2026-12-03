/* Página Inicio: render de "lo más vendido" según zona + animaciones de scroll. */

/* ===== RENDER DE "LO MÁS VENDIDO" ===== */
function renderDestacados() {
  const contenedor = document.querySelector('[data-destacados]');
  if (!contenedor) return;

  const zona = document.body.classList.contains('zona-urban') ? 'urban' : 'premium';
  const destacados = PRENDAS
    .filter((p) => p.zona === zona && p.destacadoOrden)
    .sort((a, b) => a.destacadoOrden - b.destacadoOrden);

  contenedor.innerHTML = destacados.map((p) => `
    <article class="producto-tarjeta" data-id="${p.id}">
      <a href="${p.zona === 'urban' ? 'ficha-urban.html' : 'ficha.html'}?id=${p.id}">
        <div class="producto-tarjeta__imagen" style="background:${p.colorFondo}">
          <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
        </div>
        <p class="producto-tarjeta__nombre">${p.nombre}</p>
        <p class="producto-tarjeta__precio">${p.precio.toFixed(2).replace('.', ',')} €</p>
      </a>
      <button type="button" class="boton boton--borde boton--ancho" data-anadir-destacado="${p.id}">Añadir a la cesta</button>
    </article>
  `).join('');

  contenedor.querySelectorAll('[data-anadir-destacado]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const producto = destacados.find((p) => p.id === boton.dataset.anadirDestacado);
      abrirSelectorTalla(producto);
    });
  });
}

renderDestacados();
document.addEventListener('zonacambio', renderDestacados);

/* ===== ANIMACIONES DE SCROLL ===== */
if (window.gsap && window.ScrollTrigger && !MOTION_REDUCIDO) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({ defaults: { ease: 'power3.out', duration: ES_MOVIL ? .5 : .8 } })
    .from('.hero__ante', { opacity: 0, y: 20 })
    .from('.hero__titulo', { opacity: 0, y: 30 }, '-=0.5')
    .from('.hero__texto', { opacity: 0, y: 20 }, '-=0.5')
    .from('.hero__botones', { opacity: 0, y: 20 }, '-=0.5')
    .from('.hero__imagen-wrap', { opacity: 0, scale: .9, rotate: 4 }, '-=0.6');

  gsap.from('.categoria-tarjeta', {
    opacity: 0,
    y: ES_MOVIL ? 16 : 30,
    duration: ES_MOVIL ? .4 : .6,
    stagger: ES_MOVIL ? .06 : .12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.categorias__rejilla', start: 'top 80%' },
  });

  gsap.from('.producto-tarjeta', {
    opacity: 0,
    y: ES_MOVIL ? 16 : 30,
    duration: ES_MOVIL ? .4 : .6,
    stagger: ES_MOVIL ? .06 : .12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.mas-vendido__rejilla', start: 'top 80%' },
  });

  // ponytail: scrub sin pin real — efecto "entra y se asienta" sin gestionar el espaciador que exige pin: true
  gsap.from('.banda-donacion__interior', {
    scale: .92,
    duration: .8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.banda-donacion__interior',
      start: 'top 85%',
      end: 'top 40%',
      scrub: true,
    },
  });
}
