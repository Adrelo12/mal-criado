/* Página Ayuda: pestañas de incidencias, subida de foto y donación. */

const CONFIG_INCIDENCIAS = {
  devolucion: {
    prenda: 'Prenda',
    motivo: 'Motivo',
    opcionesMotivo: ['Elige un motivo', 'No es de mi talla', 'No me convence', 'Ha llegado tarde', 'Otro motivo'],
  },
  prenda: {
    prenda: 'Prenda afectada',
    motivo: 'Tipo de problema',
    opcionesMotivo: ['Elige un motivo', 'Prenda defectuosa', 'Talla incorrecta', 'No coincide con la foto', 'Otro motivo'],
  },
  pedido: {
    prenda: 'Prenda (opcional)',
    motivo: 'Tipo de incidencia',
    opcionesMotivo: ['Elige un motivo', 'Pedido incompleto', 'Pedido no entregado', 'Dirección incorrecta', 'Otro motivo'],
  },
};

function aplicarPestanaIncidencia(tipo) {
  const config = CONFIG_INCIDENCIAS[tipo];
  document.querySelector('[data-label-prenda]').textContent = config.prenda;
  document.querySelector('[data-label-motivo]').textContent = config.motivo;
  document.querySelector('[data-select-motivo]').innerHTML = config.opcionesMotivo
    .map((texto, i) => `<option value="${texto}" ${i === 0 ? 'disabled selected' : ''}>${texto}</option>`)
    .join('');
}

function inicializarPestanas() {
  const botones = document.querySelectorAll('[data-pestana-incidencia]');
  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      botones.forEach((b) => b.classList.remove('activa'));
      boton.classList.add('activa');
      aplicarPestanaIncidencia(boton.dataset.pestanaIncidencia);
    });
  });
}

function rellenarSelectPrendas() {
  const select = document.querySelector('[data-select-prenda]');
  if (!select || typeof PRENDAS === 'undefined') return;
  select.innerHTML = '<option value="" disabled selected>Selecciona la prenda</option>'
    + PRENDAS.map((p) => `<option value="${p.id}">${p.nombre}</option>`).join('');
}

/* ===== ZONA DE SUBIDA DE FOTO ===== */
function inicializarZonaSubida() {
  const zona = document.querySelector('[data-zona-subida]');
  const input = document.querySelector('[data-input-foto]');
  const error = document.querySelector('[data-error-foto]');
  if (!zona || !input) return;

  const TIPOS_VALIDOS = ['image/jpeg', 'image/png', 'image/webp'];
  const TAMANO_MAXIMO = 5 * 1024 * 1024;

  function procesarArchivo(archivo) {
    error.textContent = '';
    if (!archivo) return;
    if (!TIPOS_VALIDOS.includes(archivo.type)) {
      error.textContent = 'Solo se aceptan imágenes JPG, PNG o WEBP.';
      return;
    }
    if (archivo.size > TAMANO_MAXIMO) {
      error.textContent = 'La imagen no puede superar los 5 MB.';
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      zona.innerHTML = `<img src="${lector.result}" alt="Vista previa de la foto subida" class="zona-subida__vista-previa">`;
    };
    lector.readAsDataURL(archivo);
  }

  zona.addEventListener('click', () => input.click());
  input.addEventListener('change', () => procesarArchivo(input.files[0]));

  ['dragover', 'dragenter'].forEach((evento) => {
    zona.addEventListener(evento, (e) => {
      e.preventDefault();
      zona.classList.add('arrastrando');
    });
  });
  ['dragleave', 'drop'].forEach((evento) => {
    zona.addEventListener(evento, (e) => {
      e.preventDefault();
      zona.classList.remove('arrastrando');
    });
  });
  zona.addEventListener('drop', (e) => procesarArchivo(e.dataTransfer.files[0]));
}

/* ===== FORMULARIOS (sin servidor: solo feedback local) ===== */
function mostrarAviso(selector) {
  const aviso = document.querySelector(selector);
  if (!aviso) return;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 4000);
}

function inicializarFormularios() {
  const formIncidencia = document.querySelector('[data-form-incidencia]');
  if (formIncidencia) {
    formIncidencia.addEventListener('submit', (e) => {
      e.preventDefault();
      mostrarAviso('[data-aviso-incidencia]');
      formIncidencia.reset();
    });
  }

  const formDonacion = document.querySelector('[data-form-donacion]');
  if (formDonacion) {
    formDonacion.addEventListener('submit', (e) => {
      e.preventDefault();
      guardarStorage('malcriado_descuento_donacion', { porcentaje: 10, fecha: Date.now() });
      mostrarAviso('[data-aviso-donacion]');
      formDonacion.reset();
    });
  }
}

inicializarPestanas();
rellenarSelectPrendas();
inicializarZonaSubida();
inicializarFormularios();
