/**
 * Ejercicio 4 — Reserva de mesa (UT06 · Eventos e interactividad)
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace: formulario de reservas con contador de caracteres, texto de mesa
 * según comensales, borrado con Escape, resaltado del grupo con foco y lista
 * de reservas. Todo con addEventListener y textContent.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias al DOM: se buscan una sola vez, no en cada evento.
  const form = document.getElementById('form-reserva');
  const nombre = document.getElementById('nombre');
  const contador = document.getElementById('contador');
  const personas = document.getElementById('personas');
  const infoMesa = document.getElementById('info-mesa');
  const comentario = document.getElementById('comentario');
  const reservas = document.getElementById('reservas');

  // Umbral del aviso visual (interpretación acordada: 35 inclusive).
  const UMBRAL_LIMITE = 35;

  /**
   * Actualiza el contador de caracteres del nombre y avisa al llegar al umbral.
   * @returns {void}
   */
  function contar() {
    const n = nombre.value.length;
    // textContent: el número se muestra como texto, nunca como HTML.
    contador.textContent = n;
    // toggle con 2.º argumento: añade la clase si es true y la quita si es false.
    contador.classList.toggle('limite', n >= UMBRAL_LIMITE);
  }

  /**
   * Escribe «Mesa para N» según la opción elegida en el desplegable.
   * @returns {void}
   */
  function pintarMesa() {
    // value es siempre texto, y aquí solo se muestra, no hace falta Number().
    infoMesa.textContent = `Mesa para ${personas.value}`;
  }

  // 2. Contador: 'input' salta con cada cambio, también al pegar o borrar.
  nombre.addEventListener('input', contar);

  // 3. Comensales: 'change' salta al confirmar la elección en el select.
  personas.addEventListener('change', pintarMesa);

  // 4. Escape en los comentarios los vacía. Solo en este campo, no global.
  comentario.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      comentario.value = '';
    }
  });

  // 5. Resaltado del grupo con foco. focus/blur NO burbujean, focusin/focusout
  // sí: por eso basta un listener en el formulario (delegación).
  form.addEventListener('focusin', (e) => {
    // closest sube hasta el .grupo; el botón no está en uno, y ?. evita el error.
    e.target.closest('.grupo')?.classList.add('activo');
  });
  form.addEventListener('focusout', (e) => {
    e.target.closest('.grupo')?.classList.remove('activo');
  });

  // 6. Envío: se cancela el envío nativo para gestionarlo con JavaScript.
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // trim: un nombre de solo espacios cuenta como vacío.
    const nom = nombre.value.trim();
    if (nom === '') {
      // Guarda con return temprano: no se crea nada y el foco vuelve al campo.
      nombre.focus();
      return;
    }

    const coment = comentario.value.trim();
    let texto = `[${personas.value} pers.] ${nom}`;
    if (coment !== '') {
      texto += ` — ${coment}`;
    }

    const li = document.createElement('li');
    // textContent y no HTML interpretado: lo escrito por el usuario es solo texto.
    li.textContent = texto;
    reservas.prepend(li);

    // reset() restaura los valores iniciales pero NO dispara 'input' ni 'change',
    // así que el contador y el texto de la mesa hay que repintarlos a mano.
    form.reset();
    contar();
    pintarMesa();
  });
});