/**
 * Ejercicio 2 · Panel de eventos del lienzo
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: muestra en un panel los datos del objeto event
 * (ratón, teclado y formulario) y usa preventDefault() para que el
 * formulario de búsqueda no recargue la página.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias a los elementos (una sola vez, no en cada evento).
  const lienzo = document.getElementById('lienzo');
  const tipo = document.getElementById('tipo');
  const ventana = document.getElementById('ventana');
  const posLienzo = document.getElementById('lienzo-pos');
  const tecla = document.getElementById('tecla');
  const form = document.getElementById('buscar');
  const mensaje = document.getElementById('mensaje');

  // 2. Ratón sobre el lienzo. Solo escribe texto en el panel (trabajo barato),
  // así que no hace falta limitarlo con throttle aunque se dispare muchas veces.
  lienzo.addEventListener('mousemove', (e) => {
    tipo.textContent = e.type;
    // clientX/Y se miden desde la esquina de la ventana del navegador...
    ventana.textContent = `clientX ${e.clientX} · clientY ${e.clientY}`;
    // ...y offsetX/Y desde la esquina del elemento sobre el que está el ratón.
    posLienzo.textContent = `offsetX ${e.offsetX} · offsetY ${e.offsetY}`;
  });

  // El doble clic alterna la clase: sin segundo argumento, toggle la pone si
  // no está y la quita si está. El aspecto lo define el CSS (.resaltado).
  lienzo.addEventListener('dblclick', () => {
    lienzo.classList.toggle('resaltado');
  });

  // Alt + clic: e.altKey es true si Alt estaba pulsada durante el clic.
  lienzo.addEventListener('click', (e) => {
    if (e.altKey) tipo.textContent = 'Alt + clic';
  });

    // 3. Teclado: se escucha en document para captar las teclas en toda la página.
  document.addEventListener('keydown', (e) => {
    // Si se escribe en el buscador, esas teclas son para el campo: no hacemos nada.
    if (e.target.tagName === 'INPUT') return;

    // Escape limpia el panel: las cuatro celdas vuelven a su valor inicial.
    if (e.key === 'Escape') {
      [tipo, ventana, posLienzo, tecla].forEach((celda) => {
        celda.textContent = '—';
      });
      return; // la propia tecla Escape no se muestra
    }

    tipo.textContent = e.type;

    // key es la tecla lógica (el carácter) y code la tecla física del teclado.
    tecla.textContent = `${e.key} / ${e.code}`;
  });

  // 4. Formulario: el evento submit lo emite el FORM (por Intro o por el botón).
  // Sin preventDefault() el navegador recargaría la página.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = form.elements.q.value.trim();
    mensaje.textContent = `Buscarías: ${texto}`;
  });


});