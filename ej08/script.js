/**
 * Ejercicio 8 · Centro de avisos
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: los botones de los módulos lanzan el evento
 * personalizado aviso:nuevo; tres consumidores (contador, lista y región
 * aria-live) lo escuchan en document y pueden silenciarse y reactivarse
 * con un AbortController.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias: se buscan una sola vez al cargar.
  const modulos = document.getElementById('modulos');
  const contador = document.getElementById('contador');
  const avisos = document.getElementById('avisos');
  const lector = document.getElementById('lector');
  const primera = document.getElementById('primera');
  const botonSilenciar = document.getElementById('silenciar');

  // 2. Estado del bloque.
  let sinLeer = 0;            // lo incrementa solo el consumidor: en silencio no suma
  let avisoMostrado = false;  // el aviso de primera vez sale una sola vez por sesión
  let controlador = null;     // null = avisos silenciados

  /**
   * Registra los consumidores del evento aviso:nuevo. Todos comparten la misma
   * signal, así que un único abort() los retira a la vez.
   * @param {AbortSignal} signal señal del AbortController vigente
   * @returns {void}
   */
  function registrarConsumidores(signal) {
    // Consumidor 1: contador de la cabecera.
    document.addEventListener('aviso:nuevo', () => {
      sinLeer++;
      contador.textContent = sinLeer;
    }, { signal });

    // Consumidor 2: lista, con el aviso más reciente arriba (prepend).
    document.addEventListener('aviso:nuevo', (e) => {
      const { tipo, texto, hora } = e.detail;
      const li = document.createElement('li');
      // textContent: aunque el texto venga de data-*, se trata siempre como texto.
      li.textContent = `${hora} · ${tipo}: ${texto}`;
      avisos.prepend(li);
    }, { signal });

    // Consumidor 3: región aria-live para lectores de pantalla.
    document.addEventListener('aviso:nuevo', (e) => {
      lector.textContent = `Nuevo aviso: ${e.detail.texto}`;
    }, { signal });

    // Consumidor 4: aviso de primera vez. once lo retira solo tras ejecutarse.
    // Si ya se mostró en esta sesión no se vuelve a registrar al reactivar.
    if (!avisoMostrado) {
      document.addEventListener('aviso:nuevo', () => {
        avisoMostrado = true;
        primera.hidden = false;
      }, { once: true, signal });
    }
  }

  // 3. Productor: UN listener delegado en #modulos. Va SIN signal porque el
  // productor sigue activo aunque los consumidores estén silenciados.
  modulos.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-tipo]');
    if (!boton || !modulos.contains(boton)) return;

    const { tipo, texto } = boton.dataset;
    const hora = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    // bubbles: true es imprescindible: el evento nace en el botón y los
    // consumidores escuchan en document; sin burbujeo no les llegaría.
    // La información viaja en detail, el productor no conoce a nadie.
    boton.dispatchEvent(new CustomEvent('aviso:nuevo', {
      bubbles: true,
      detail: { tipo, texto, hora },
    }));
  });

  // 4. Silenciar / reactivar con el mismo botón.
  botonSilenciar.addEventListener('click', () => {
    if (controlador) {
      // Silenciar: abort() retira de golpe todos los consumidores.
      controlador.abort();
      controlador = null; // una signal abortada no se puede reutilizar
      botonSilenciar.textContent = 'Reactivar avisos';
      lector.textContent = 'Avisos silenciados';
    } else {
      // Reactivar: controlador NUEVO y se vuelven a registrar los consumidores.
      controlador = new AbortController();
      registrarConsumidores(controlador.signal);
      botonSilenciar.textContent = 'Silenciar avisos';
      lector.textContent = 'Avisos reactivados';
    }
  });

  // 5. Arranque: los avisos empiezan activos.
  controlador = new AbortController();
  registrarConsumidores(controlador.signal);
});