
/**
 * Práctica evaluable UT6 · Tablero de tareas
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 *
 * Tablero de tareas de tres columnas con gestión de estado,
 * delegación de eventos, filtrado con antirrebote,
 * atajos de teclado, eventos personalizados y accesibilidad.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==================================================
  // 1. REFERENCIAS AL DOM
  // ==================================================

  const tablero = document.getElementById('tablero');
  const form = document.getElementById('form-tarea');
  const nueva = document.getElementById('nueva');
  const error = document.getElementById('error');
  const filtro = document.getElementById('filtro');
  const atajos = document.getElementById('atajos');
  const ayudaBtn = document.getElementById('ayuda-btn');
  const ayuda = document.getElementById('ayuda');
  const anuncios = document.getElementById('anuncios');

  // ==================================================
  // 2. CONSTANTES Y REFERENCIAS A LAS COLUMNAS
  // ==================================================

  const COLUMNAS = ['pendiente', 'curso', 'hecha'];

  const NOMBRES = {
    pendiente: 'Pendiente',
    curso: 'En curso',
    hecha: 'Hecha',
  };

  const ESPERA = 300;

  const listas = {};
  const contadores = {};

  COLUMNAS.forEach((columna) => {
    listas[columna] = tablero.querySelector(
      `[data-columna="${columna}"] ul`
    );

    contadores[columna] = tablero.querySelector(
      `[data-contador="${columna}"]`
    );
  });

  // ==================================================
  // 3. ESTADO DE LA APLICACIÓN (R3)
  // ==================================================

  let tareas = [
    { id: 1, texto: 'Leer la UT6', columna: 'hecha' },
    { id: 2, texto: 'Hacer los ejercicios 1-4', columna: 'curso' },
    { id: 3, texto: 'Entregar la práctica', columna: 'pendiente' },
  ];

  let siguienteId = 4;
  let textoFiltro = '';
  let temporizador = null;

  // ==================================================
  // 4. CREACIÓN DE ELEMENTOS DEL DOM (R3 Y R7)
  // ==================================================

  /**
   * Crea un botón de acción accesible.
   */
  function crearBoton(accion, simbolo, etiqueta, deshabilitado) {
    const boton = document.createElement('button');

    boton.type = 'button';
    boton.dataset.accion = accion;
    boton.setAttribute('aria-label', etiqueta);
    boton.textContent = simbolo;
    boton.disabled = deshabilitado;

    return boton;
  }

  /**
   * Crea la tarjeta correspondiente a una tarea.
   */
  function crearTarjeta(tarea) {
    const posicion = COLUMNAS.indexOf(tarea.columna);

    const li = document.createElement('li');
    li.className = 'tarjeta';
    li.dataset.id = tarea.id;

    const texto = document.createElement('span');
    texto.textContent = tarea.texto;

    const acciones = document.createElement('div');
    acciones.className = 'acciones';

    acciones.append(
      crearBoton(
        'izquierda',
        '←',
        `Mover «${tarea.texto}» a la izquierda`,
        posicion === 0
      ),
      crearBoton(
        'derecha',
        '→',
        `Mover «${tarea.texto}» a la derecha`,
        posicion === COLUMNAS.length - 1
      ),
      crearBoton(
        'borrar',
        '✕',
        `Borrar «${tarea.texto}»`,
        false
      )
    );

    li.append(texto, acciones);

    return li;
  }

  // ==================================================
  // 5. RENDERIZADO DEL TABLERO (R3 Y R4)
  // ==================================================

  /**
   * Pinta las tareas que coinciden con el filtro.
   * El array original no se modifica al filtrar.
   */
  function render() {
    COLUMNAS.forEach((columna) => {
      listas[columna].replaceChildren();
    });

    const tareasVisibles = tareas.filter((tarea) =>
      tarea.texto.toLowerCase().includes(textoFiltro)
    );

    tareasVisibles.forEach((tarea) => {
      listas[tarea.columna].append(crearTarjeta(tarea));
    });
  }

  // ==================================================
  // 6. EVENTOS PERSONALIZADOS (R6)
  // ==================================================

  /**
   * Emite un evento personalizado cuando cambia el tablero.
   */
  function notificar(mensaje) {
    tablero.dispatchEvent(
      new CustomEvent('tablero:cambia', {
        bubbles: true,
        detail: { mensaje },
      })
    );
  }

  /**
   * Actualiza los contadores a partir del estado real.
   */
  function actualizarContadores() {
    COLUMNAS.forEach((columna) => {
      const cantidad = tareas.filter(
        (tarea) => tarea.columna === columna
      ).length;

      contadores[columna].textContent = cantidad;
    });
  }

  // Consumidor 1: actualiza los contadores.
  document.addEventListener('tablero:cambia', () => {
    actualizarContadores();
  });

  // Consumidor 2: anuncia el cambio de forma accesible.
  document.addEventListener('tablero:cambia', (e) => {
    anuncios.textContent = e.detail.mensaje;
  });

  // ==================================================
  // 7. ALTA DE TAREAS Y VALIDACIÓN (R1)
  // ==================================================

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const texto = nueva.value.trim();

    if (texto === '') {
      error.textContent = 'Escribe el texto de la tarea.';
      nueva.focus();
      return;
    }

    error.textContent = '';

    tareas.push({
      id: siguienteId++,
      texto,
      columna: 'pendiente',
    });

    render();

    notificar(`Tarea añadida: ${texto}`);

    form.reset();
    nueva.focus();
  });

  // Limpiar el mensaje de error al volver a escribir.
  nueva.addEventListener('input', () => {
    error.textContent = '';
  });

  // ==================================================
  // 8. GESTIÓN DEL FOCO (R7)
  // ==================================================

  /**
   * Recupera el foco después de volver a pintar el tablero.
   */
  function recuperarFoco(id, accion) {
    const tarjeta = tablero.querySelector(
      `.tarjeta[data-id="${id}"]`
    );

    if (tarjeta) {
      const boton = tarjeta.querySelector(
        `[data-accion="${accion}"]:not(:disabled)`
      );

      const alternativa = tarjeta.querySelector(
        'button:not(:disabled)'
      );

      if (boton) {
        boton.focus();
        return;
      }

      if (alternativa) {
        alternativa.focus();
        return;
      }
    }

    nueva.focus();
  }

  // ==================================================
  // 9. DELEGACIÓN DE EVENTOS (R2)
  // ==================================================

  tablero.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');

    // Ignorar clics que no correspondan a botones de acción.
    if (!boton || !tablero.contains(boton) || boton.disabled) {
      return;
    }

    const tarjeta = boton.closest('.tarjeta');

    if (!tarjeta) {
      return;
    }

    // Los atributos data-* contienen cadenas de texto.
    const id = Number(tarjeta.dataset.id);
    const accion = boton.dataset.accion;

    // Buscar la tarea real dentro del array.
    const tarea = tareas.find((tarea) => tarea.id === id);

    if (!tarea) {
      return;
    }

    const posicion = COLUMNAS.indexOf(tarea.columna);

    switch (accion) {
      case 'izquierda':
        if (posicion > 0) {
          tarea.columna = COLUMNAS[posicion - 1];
        } else {
          return;
        }
        break;

      case 'derecha':
        if (posicion < COLUMNAS.length - 1) {
          tarea.columna = COLUMNAS[posicion + 1];
        } else {
          return;
        }
        break;

      case 'borrar':
        tareas = tareas.filter((tarea) => tarea.id !== id);

        render();

        notificar(`Tarea eliminada: ${tarea.texto}`);

        nueva.focus();
        return;

      default:
        return;
    }

    // Si la tarea se ha movido, actualizar la interfaz.
    render();

    notificar(
      `Tarea «${tarea.texto}» movida a ${NOMBRES[tarea.columna]}`
    );

    recuperarFoco(id, accion);
  });

  // ==================================================
  // 10. FILTRADO CON ANTIRREBOTE (R4)
  // ==================================================

  filtro.addEventListener('input', () => {
    // Cancelar el filtrado anterior si todavía está pendiente.
    clearTimeout(temporizador);

    // Esperar hasta que el usuario deje de escribir.
    temporizador = setTimeout(() => {
      textoFiltro = filtro.value.trim().toLowerCase();

      render();

      temporizador = null;
    }, ESPERA);
  });

  // ==================================================
  // 11. CUADRO DE AYUDA (R5)
  // ==================================================

  function abrirAyuda() {
    if (!ayuda.open) {
      ayuda.showModal();
    }
  }

  ayudaBtn.addEventListener('click', abrirAyuda);

  // ==================================================
  // 12. ATAJOS DE TECLADO (R5 Y R7)
  // ==================================================

  document.addEventListener('keydown', (e) => {
    // No ejecutar atajos si están desactivados.
    if (!atajos.checked) {
      return;
    }

    // El diálogo gestiona Escape de forma nativa.
    if (ayuda.open) {
      return;
    }

    // No interferir con otros atajos del navegador.
    if (e.ctrlKey || e.altKey || e.metaKey || e.isComposing) {
      return;
    }

    // No ejecutar atajos mientras el usuario escribe.
    if (
      e.target.matches('input, textarea, select') ||
      e.target.isContentEditable
    ) {
      return;
    }

    switch (e.key.toLowerCase()) {
      case 'n':
        e.preventDefault();
        nueva.focus();
        break;

      case '/':
        e.preventDefault();
        filtro.focus();
        break;

      case '?':
        e.preventDefault();
        abrirAyuda();
        break;

      default:
        return;
    }
  });

  // ==================================================
  // 13. INICIALIZACIÓN DE LA APLICACIÓN
  // ==================================================

  render();
  actualizarContadores();
});
