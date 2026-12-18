/**
 * Práctica evaluable UT6 · Tablero de tareas
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: tablero de tareas de tres columnas cuyo estado vive en
 * un array y se pinta con render(). Los manejadores solo cambian el array.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias: se buscan una sola vez al cargar.
  const tablero = document.getElementById('tablero');
  const form = document.getElementById('form-tarea');
  const nueva = document.getElementById('nueva');
  const error = document.getElementById('error');

  // 2. Datos fijos del tablero. El orden del array es el orden de las columnas.
  const COLUMNAS = ['pendiente', 'curso', 'hecha'];
  const NOMBRES = { pendiente: 'Pendiente', curso: 'En curso', hecha: 'Hecha' };

  // Lista (ul) de cada columna, buscada una vez: render() la usa en cada pintado.
  const listas = {};
  COLUMNAS.forEach((columna) => {
    listas[columna] = tablero.querySelector(`[data-columna="${columna}"] ul`);
  });

  // 3. Estado: ÚNICA fuente de verdad. La pantalla se deduce de aquí (R3).
  let tareas = [
    { id: 1, texto: 'Leer la UT6', columna: 'hecha' },
    { id: 2, texto: 'Hacer los ejercicios 1-4', columna: 'curso' },
    { id: 3, texto: 'Entregar la práctica', columna: 'pendiente' },
  ];
  // Los ids no se reutilizan aunque se borre una tarea, para que sigan siendo únicos.
  let siguienteId = 4;

  /**
   * Crea un botón de acción con símbolo y nombre accesible.
   * @param {string} accion valor de data-accion (izquierda, derecha o borrar)
   * @param {string} simbolo carácter que se ve en el botón
   * @param {string} etiqueta aria-label: lo que anuncia el lector de pantalla
   * @param {boolean} deshabilitado true si la acción no tiene sentido
   * @returns {HTMLButtonElement}
   */
  function crearBoton(accion, simbolo, etiqueta, deshabilitado) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.dataset.accion = accion;
    // Un símbolo solo no dice nada a un lector de pantalla: hace falta aria-label (R7).
    boton.setAttribute('aria-label', etiqueta);
    boton.textContent = simbolo;
    boton.disabled = deshabilitado;
    return boton;
  }

  /**
   * Crea la tarjeta (li) de una tarea con sus tres botones.
   * @param {{id: number, texto: string, columna: string}} tarea tarea a pintar
   * @returns {HTMLLIElement}
   */
  function crearTarjeta(tarea) {
    const posicion = COLUMNAS.indexOf(tarea.columna);
    const li = document.createElement('li');
    li.className = 'tarjeta';
    // El id viaja en el DOM para que el manejador sepa qué tarea del array tocar.
    li.dataset.id = tarea.id;

    const texto = document.createElement('span');
    // textContent: el texto lo escribe el usuario, nunca se interpreta como HTML.
    texto.textContent = tarea.texto;

    const acciones = document.createElement('div');
    acciones.className = 'acciones';
    acciones.append(
      // Los botones sin sentido salen deshabilitados: no se puede ir más allá de los extremos.
      crearBoton('izquierda', '←', `Mover «${tarea.texto}» a la izquierda`, posicion === 0),
      crearBoton('derecha', '→', `Mover «${tarea.texto}» a la derecha`, posicion === COLUMNAS.length - 1),
      crearBoton('borrar', '✕', `Borrar «${tarea.texto}»`, false)
    );

    li.append(texto, acciones);
    return li;
  }

  /**
   * Pinta el tablero entero a partir del array tareas. Es la única función
   * que escribe tarjetas en el DOM. No registra manejadores: la delegación
   * en #tablero (R2) ya cubre las tarjetas que se creen aquí.
   * @returns {void}
   */
  function render() {
    // Se vacía y se repinta todo: más simple y seguro que parchear el DOM.
    COLUMNAS.forEach((columna) => listas[columna].replaceChildren());
    tareas.forEach((tarea) => listas[tarea.columna].append(crearTarjeta(tarea)));
  }

    // 3b. Alta de tareas (R1). Se cancela el envío nativo y se gestiona por código.
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // trim: un texto de solo espacios cuenta como vacío.
    const texto = nueva.value.trim();
    if (texto === '') {
      // #error tiene role="alert": al cambiar su texto, el lector lo anuncia solo.
      error.textContent = 'Escribe el texto de la tarea.';
      // El foco vuelve al campo para corregir sin buscar con el ratón.
      nueva.focus();
      return;
    }

    error.textContent = '';
    // El manejador solo cambia el array; render() hace el resto (R3).
    tareas.push({ id: siguienteId++, texto, columna: 'pendiente' });
    render();
    form.reset();
    nueva.focus();
  });

  // El mensaje de error deja de tener sentido en cuanto el usuario vuelve a escribir.
  nueva.addEventListener('input', () => {
    error.textContent = '';
  });

  // 4. Pintado inicial.
  render();
});