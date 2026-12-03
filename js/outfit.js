/* Diseña tu outfit: armario reactivo a la zona, muñeco por capas y total en vivo.
   Slots del muñeco: superior, inferior, calzado (siempre con prenda) + gorra, bufanda (opcionales). */

const SLOT_POR_CATEGORIA = {
  camisetas: 'superior', sudaderas: 'superior', chaquetas: 'superior', vestidos: 'superior',
  pantalones: 'inferior',
  calzado: 'calzado',
};

const SLOTS_OBLIGATORIOS = ['superior', 'inferior', 'calzado'];
const SLOTS_OPCIONALES = ['gorra', 'bufanda'];
const ETIQUETA_SLOT = { superior: 'Superior', inferior: 'Inferior', calzado: 'Calzado', gorra: 'Gorra', bufanda: 'Bufanda' };

let filtroArmario = 'todo';
let outfitActual = {}; // { superior, inferior, calzado: prenda; gorra, bufanda: prenda|null }
let slotSimilares = 'superior';

function zonaActual() {
  return document.body.classList.contains('zona-urban') ? 'urban' : 'premium';
}

function slotDe(prenda) {
  return prenda.slotOutfit || SLOT_POR_CATEGORIA[prenda.categoria];
}

function prendasDelArmario() {
  return PRENDAS.filter((p) => p.zona === zonaActual() && slotDe(p));
}

function equiparPorDefecto() {
  const lista = prendasDelArmario();
  const porSlot = (slot, idPreferido) => lista.find((p) => p.id === idPreferido) || lista.find((p) => slotDe(p) === slot);
  outfitActual = {
    superior: porSlot('superior', zonaActual() === 'urban' ? 'p5' : 'p1'),
    inferior: porSlot('inferior', zonaActual() === 'urban' ? 'p8' : 'p11'),
    calzado: porSlot('calzado', zonaActual() === 'urban' ? 'p27' : 'p23'),
    gorra: null,
    bufanda: null,
  };
}

/* ===== ARMARIO DIGITAL ===== */
function inicializarPestanasArmario() {
  document.querySelectorAll('[data-pestana-armario]').forEach((boton) => {
    boton.addEventListener('click', () => {
      document.querySelectorAll('[data-pestana-armario]').forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
      filtroArmario = boton.dataset.pestanaArmario;
      renderArmario();
    });
  });
}

function renderArmario() {
  const lista = prendasDelArmario().filter((p) => {
    if (filtroArmario === 'todo') return true;
    if (filtroArmario === 'accesorios') return p.slotOutfit === 'gorra' || p.slotOutfit === 'bufanda';
    return slotDe(p) === filtroArmario;
  });

  document.querySelector('[data-armario-lista]').innerHTML = lista.map((p) => `
    <article class="armario__prenda">
      <div class="armario__prenda__imagen" style="background:${escaparHTML(p.colorFondo)}"><img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}"></div>
      <div class="armario__prenda__info">
        <p class="armario__prenda__nombre">${escaparHTML(p.nombre)}</p>
        <p class="armario__prenda__precio">${p.precio.toFixed(2).replace('.', ',')} €</p>
      </div>
      <button type="button" class="boton boton--borde" data-usar="${p.id}">Usar</button>
    </article>
  `).join('');

  document.querySelectorAll('[data-usar]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const prenda = PRENDAS.find((p) => p.id === boton.dataset.usar);
      equiparPrenda(prenda);
    });
  });
}

/* ===== MUÑECO ===== */
function pintarCapa(slot, prenda) {
  const capa = document.querySelector(`[data-capa="${slot}"]`);
  const nuevo = () => { capa.innerHTML = prenda ? `<img src="${escaparHTML(prenda.imagen)}" alt="${escaparHTML(prenda.nombre)}">` : ''; };
  if (window.gsap && !MOTION_REDUCIDO) {
    gsap.to(capa, {
      opacity: 0, scale: .9, duration: .15, onComplete: () => {
        nuevo();
        gsap.fromTo(capa, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .25, ease: 'back.out(1.6)' });
      },
    });
  } else {
    nuevo();
  }
}

function renderMuneco() {
  [...SLOTS_OBLIGATORIOS, ...SLOTS_OPCIONALES].forEach((slot) => {
    const capa = document.querySelector(`[data-capa="${slot}"]`);
    const prenda = outfitActual[slot];
    capa.innerHTML = prenda ? `<img src="${escaparHTML(prenda.imagen)}" alt="${escaparHTML(prenda.nombre)}">` : '';
  });
}

/* ===== PRENDAS DEL OUTFIT (panel derecho) ===== */
function renderPrendasOutfit() {
  const contenedor = document.querySelector('[data-outfit-prendas]');
  const slots = [...SLOTS_OBLIGATORIOS, ...SLOTS_OPCIONALES].filter((slot) => outfitActual[slot]);

  contenedor.innerHTML = slots.map((slot) => {
    const p = outfitActual[slot];
    const quitar = SLOTS_OPCIONALES.includes(slot) ? `<button type="button" class="outfit-prenda__similares" data-quitar="${slot}">Quitar</button>` : '';
    return `
      <article class="tarjeta outfit-prenda">
        <div class="outfit-prenda__imagen" style="background:${escaparHTML(p.colorFondo)}"><img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}"></div>
        <div style="flex:1">
          <span class="outfit-prenda__etiqueta">${ETIQUETA_SLOT[slot]}</span>
          <p class="outfit-prenda__nombre">${escaparHTML(p.nombre)}</p>
          <p class="outfit-prenda__precio">${p.precio.toFixed(2).replace('.', ',')} €</p>
        </div>
        <div class="outfit-prenda__acciones">
          <button type="button" class="boton boton--borde" data-cambiar="${slot}">Cambiar</button>
          <button type="button" class="outfit-prenda__similares" data-similares-slot="${slot}">Similares</button>
          ${quitar}
        </div>
      </article>
    `;
  }).join('');

  contenedor.querySelectorAll('[data-cambiar], [data-similares-slot]').forEach((boton) => {
    boton.addEventListener('click', () => {
      slotSimilares = boton.dataset.cambiar || boton.dataset.similaresSlot;
      renderSimilares();
    });
  });

  contenedor.querySelectorAll('[data-quitar]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const slot = boton.dataset.quitar;
      outfitActual[slot] = null;
      pintarCapa(slot, null);
      renderPrendasOutfit();
      renderTotal();
    });
  });
}

function renderSimilares() {
  const actual = outfitActual[slotSimilares];
  const opciones = prendasDelArmario()
    .filter((p) => slotDe(p) === slotSimilares && (!actual || p.id !== actual.id))
    .slice(0, 4);

  const etiquetasTitulo = { superior: 'la prenda superior', inferior: 'la prenda inferior', calzado: 'el calzado', gorra: 'la gorra', bufanda: 'la bufanda' };
  document.querySelector('[data-similares-titulo]').textContent = 'Opciones similares a ' + etiquetasTitulo[slotSimilares];

  document.querySelector('[data-similares-rejilla]').innerHTML = opciones.map((p) => `
    <button type="button" data-elegir="${p.id}" style="background:${escaparHTML(p.colorFondo)}" title="${escaparHTML(p.nombre)}">
      <img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}">
    </button>
  `).join('');

  document.querySelectorAll('[data-elegir]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const prenda = PRENDAS.find((p) => p.id === boton.dataset.elegir);
      equiparPrenda(prenda);
    });
  });
}

function equiparPrenda(prenda) {
  const slot = slotDe(prenda);
  if (!slot) return;
  outfitActual[slot] = prenda;
  pintarCapa(slot, prenda);
  renderPrendasOutfit();
  slotSimilares = slot;
  renderSimilares();
  renderTotal();
}

/* ===== TOTAL Y CARRITO ===== */
function prendasEquipadas() {
  return [...SLOTS_OBLIGATORIOS, ...SLOTS_OPCIONALES].map((slot) => outfitActual[slot]).filter(Boolean);
}

function renderTotal() {
  const prendas = prendasEquipadas();
  const total = prendas.reduce((s, p) => s + p.precio, 0);
  document.querySelector('[data-outfit-total]').textContent = total.toFixed(2).replace('.', ',') + ' €';
  document.querySelector('[data-outfit-conteo]').textContent = prendas.length + (prendas.length === 1 ? ' prenda' : ' prendas');
}

function inicializarAcciones() {
  document.querySelector('[data-anadir-outfit]').addEventListener('click', () => {
    prendasEquipadas().forEach((p) => {
      anadirACesta(p, { talla: p.talla[Math.floor(p.talla.length / 2)], color: p.colores[0], cantidad: 1 });
    });
    mostrarAviso('[data-aviso-outfit]');
  });

  document.querySelector('[data-guardar-outfit]').addEventListener('click', () => {
    mostrarAviso('[data-aviso-guardado]');
  });
}

function mostrarAviso(selector) {
  const aviso = document.querySelector(selector);
  if (!aviso) return;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 3000);
}

function renderTodo() {
  equiparPorDefecto();
  renderArmario();
  renderMuneco();
  renderPrendasOutfit();
  slotSimilares = 'superior';
  renderSimilares();
  renderTotal();
}

function aplicarPrendaDesdeUrl() {
  const id = new URLSearchParams(location.search).get('prenda');
  if (!id) return;
  const prenda = PRENDAS.find((p) => p.id === id && p.zona === zonaActual() && slotDe(p));
  if (prenda) equiparPrenda(prenda);
}

inicializarPestanasArmario();
inicializarAcciones();
renderTodo();
aplicarPrendaDesdeUrl();
document.addEventListener('zonacambio', renderTodo);
