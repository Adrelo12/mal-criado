/* Gestión · Turnos semanales. Datos de ejemplo (empleados y cuadrante), sin backend. */

const EMPLEADOS = [
  { id: 'lucia', nombre: 'Lucía Martín', rol: 'Dependienta', estado: 'disponible', descanso: 3 },
  { id: 'carlos', nombre: 'Carlos Pérez', rol: 'Encargado', estado: 'disponible', descanso: 1 },
  { id: 'ana', nombre: 'Ana Romero', rol: 'Dependienta', estado: 'disponible', descanso: 2 },
  { id: 'sergio', nombre: 'Sergio Torres', rol: 'Almacén', estado: 'vacaciones', descanso: null },
  { id: 'marta', nombre: 'Marta Gil', rol: 'Dependienta', estado: 'baja', descanso: null },
  { id: 'ivan', nombre: 'Iván López', rol: 'Dependiente', estado: 'disponible', descanso: 0 },
];

const DIAS = ['Lun 16', 'Mar 17', 'Mié 18', 'Jue 19', 'Vie 20', 'Sáb 21', 'Dom 22'];
const CERRADO = 6; // domingo

const turnos = {
  manana: [['lucia', 'ana'], ['lucia', 'carlos'], ['ana', 'ivan'], ['lucia', 'carlos'], ['ana', 'ivan'], ['carlos', 'ana'], []],
  tarde: [['carlos', 'ivan'], ['ana', 'ivan'], ['carlos', 'lucia'], ['ana', 'ivan'], ['lucia', 'carlos'], ['lucia', 'ivan'], []],
};

function empleado(id) {
  return EMPLEADOS.find((e) => e.id === id);
}

/* ===== TABLA DE TURNOS ===== */
function renderTurnos() {
  ['manana', 'tarde'].forEach((turno) => {
    DIAS.forEach((_, i) => {
      const celda = document.querySelector(`[data-celda="${turno}-${i}"]`);
      if (!celda) return;
      if (i === CERRADO) {
        celda.innerHTML = '<p class="celda-cerrada">Cerrado</p>';
        return;
      }
      const ids = turnos[turno][i];
      celda.innerHTML = ids.map((id) => `<span class="pildora-empleado" draggable="true" data-empleado="${id}">${empleado(id).nombre.split(' ')[0]}</span>`).join('')
        + '<span class="pildora-asignar">+ Asignar</span>';
      inicializarDragCelda(celda, turno, i);
    });
  });
}

function inicializarDragCelda(celda, turno, dia) {
  celda.querySelectorAll('[draggable]').forEach((pildora) => {
    pildora.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', pildora.dataset.empleado);
    });
  });

  celda.addEventListener('dragover', (e) => {
    e.preventDefault();
    celda.classList.add('sobre-arrastre');
  });
  celda.addEventListener('dragleave', () => celda.classList.remove('sobre-arrastre'));
  celda.addEventListener('drop', (e) => {
    e.preventDefault();
    celda.classList.remove('sobre-arrastre');
    const id = e.dataTransfer.getData('text/plain');
    if (!id || turnos[turno][dia].includes(id)) return;
    turnos[turno][dia].push(id);
    const emp = empleado(id);
    if (emp.estado === 'disponible' && emp.descanso > 0) emp.descanso -= 1;
    renderTurnos();
    renderEmpleados();
  });
}

/* ===== PANEL DE EMPLEADOS ===== */
function renderEmpleados() {
  document.querySelector('[data-empleados-cuerpo]').innerHTML = EMPLEADOS.map((e) => {
    const noDisponible = e.estado !== 'disponible';
    const estadoHtml = noDisponible
      ? `<span class="pildora-estado pildora-estado--ausente">${e.estado === 'vacaciones' ? 'Vacaciones' : 'Baja'}</span>`
      : '<span class="pildora-estado">Disponible</span>';
    const descansoHtml = noDisponible
      ? '—'
      : `<span class="pildora-descanso ${e.descanso >= 2 ? 'pildora-descanso--verde' : 'pildora-descanso--rojo'}">${e.descanso} día${e.descanso === 1 ? '' : 's'}</span>`;
    return `
      <tr class="${noDisponible ? 'fila-no-disponible' : ''}">
        <td>
          <div class="empleado__fila" ${noDisponible ? '' : `draggable="true" data-empleado-lista="${e.id}"`}>
            <div class="empleado__avatar"></div>
            <div>
              <p class="empleado__nombre">${e.nombre}</p>
              <p class="empleado__rol">${e.rol}</p>
            </div>
          </div>
        </td>
        <td>${estadoHtml}</td>
        <td>${descansoHtml}</td>
      </tr>
    `;
  }).join('');

  document.querySelectorAll('[data-empleado-lista]').forEach((fila) => {
    fila.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', fila.dataset.empleadoLista);
    });
  });
}

/* ===== ACCIONES ===== */
function mostrarAviso(selector) {
  const aviso = document.querySelector(selector);
  if (!aviso) return;
  aviso.classList.add('visible');
  setTimeout(() => aviso.classList.remove('visible'), 3000);
}

function inicializarAcciones() {
  document.querySelector('[data-guardar-turnos]').addEventListener('click', () => mostrarAviso('[data-aviso-turnos]'));
  document.querySelectorAll('[data-nav-semana]').forEach((boton) => {
    boton.addEventListener('click', () => mostrarAviso('[data-aviso-semana]'));
  });
}

renderTurnos();
renderEmpleados();
inicializarAcciones();
