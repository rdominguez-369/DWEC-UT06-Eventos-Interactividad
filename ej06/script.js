/**
 * Ejercicio 6 · Autoguardado de apuntes
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: cuenta las pulsaciones del textarea y guarda el texto
 * 800 ms después de la última (antirrebote), o al instante con «Guardar ahora»,
 * sin contar guardados cuando el texto no ha cambiado.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias: se buscan una sola vez al cargar.
  const apuntes = document.getElementById('apuntes');
  const botonGuardar = document.getElementById('guardar-ya');
  const nInput = document.getElementById('n-input');
  const nGuardados = document.getElementById('n-guardados');
  const estado = document.getElementById('estado');

  // 2. Estado. El temporizador es una variable del bloque (no de una clausura)
  // porque lo usan dos sitios: el input lo reinicia y guardar() lo cancela.
  const ESPERA = 800;
  let pulsaciones = 0;
  let guardados = 0;
  let ultimoGuardado = ''; // el textarea empieza vacío
  let temporizador = null;

  /**
   * Guarda el texto actual si ha cambiado desde el último guardado.
   * Sirve tanto para el temporizador como para el botón «Guardar ahora».
   * @returns {void}
   */
  function guardar() {
    // Se cancela lo pendiente: así «Guardar ahora» no provoca un segundo guardado
    // 800 ms después, y si ya venimos del temporizador no hace daño.
    clearTimeout(temporizador);
    temporizador = null;

    const texto = apuntes.value;
    // Si el texto es igual al último guardado, no hay nada nuevo que guardar.
    if (texto === ultimoGuardado) {
      estado.textContent = 'Sin cambios';
      return;
    }

    ultimoGuardado = texto; // aquí iría el guardado real (localStorage, servidor…)
    guardados++;
    nGuardados.textContent = guardados;
    // Hora con 2 dígitos en cada campo para obtener el formato HH:MM:SS.
    const hora = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    estado.textContent = `Guardado a las ${hora}`;
  }

  // 3. Cada pulsación: lo barato se hace siempre y lo caro se retrasa.
  apuntes.addEventListener('input', () => {
    pulsaciones++;
    nInput.textContent = pulsaciones;
    estado.textContent = 'Cambios sin guardar…';
    // Antirrebote: se descarta la espera anterior y se empieza otra.
    clearTimeout(temporizador);
    temporizador = setTimeout(guardar, ESPERA);
  });

  // 4. «Guardar ahora»: guarda ya; guardar() ya cancela el temporizador.
  botonGuardar.addEventListener('click', guardar);
});