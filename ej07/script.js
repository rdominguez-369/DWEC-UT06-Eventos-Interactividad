/**
 * Ejercicio 7 · Preguntas frecuentes en acordeón
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: abre y cierra las respuestas de un acordeón accesible
 * con delegación de eventos (click y teclado), con la opción de mantener
 * solo una respuesta abierta a la vez. Patrón Accordion de WAI-ARIA APG.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias: se buscan una sola vez al cargar.
  const faq = document.getElementById('faq');
  const soloUna = document.getElementById('solo-una');

  /**
   * Devuelve las preguntas (botones) en orden de aparición.
   * Es una función y no una constante para leer siempre el DOM actual.
   * @returns {HTMLButtonElement[]}
   */
  const preguntas = () => [...faq.querySelectorAll('.faq-boton')];

  /**
   * Indica si una pregunta está abierta. aria-expanded es la única fuente de
   * verdad: no se guarda el estado en ninguna variable aparte.
   * @param {HTMLButtonElement} boton pregunta a consultar
   * @returns {boolean}
   */
  const estaAbierta = (boton) => boton.getAttribute('aria-expanded') === 'true';

  /**
   * Abre o cierra una pregunta: actualiza aria-expanded y muestra u oculta su panel.
   * @param {HTMLButtonElement} boton pregunta a cambiar
   * @param {boolean} abrir true para abrir, false para cerrar
   * @returns {void}
   */
  function alternar(boton, abrir) {
    // String(): los atributos ARIA guardan texto, no booleanos.
    boton.setAttribute('aria-expanded', String(abrir));
    // aria-controls apunta al id del panel que controla este botón.
    const panel = document.getElementById(boton.getAttribute('aria-controls'));
    panel.hidden = !abrir;
  }

  // 2. Click: UN listener en el contenedor sirve para todas las preguntas.
  faq.addEventListener('click', (e) => {
    // closest: el clic puede caer en un hijo del botón, no solo en el botón.
    const boton = e.target.closest('.faq-boton');
    // Guarda: ignora clics fuera de las preguntas (por ejemplo, en un panel).
    if (!boton || !faq.contains(boton)) return;

    const abrir = !estaAbierta(boton);
    // Modo «solo una»: antes de abrir esta, se cierran las demás.
    if (abrir && soloUna.checked) {
      preguntas().forEach((otra) => {
        if (otra !== boton) alternar(otra, false);
      });
    }
    alternar(boton, abrir);
  });

  // 3. Teclado: Intro y Espacio ya activan un button (disparan click), así que
  // aquí solo se añade la navegación entre preguntas del patrón APG.
  faq.addEventListener('keydown', (e) => {
    const boton = e.target.closest('.faq-boton');
    if (!boton) return; // por ejemplo, el foco no está en una pregunta

    const lista = preguntas();
    const i = lista.indexOf(boton);
    let destino;

    switch (e.key) {
      case 'ArrowDown':
        destino = lista[(i + 1) % lista.length]; // circular: tras la última, la primera
        break;
      case 'ArrowUp':
        destino = lista[(i - 1 + lista.length) % lista.length]; // evita índices negativos
        break;
      case 'Home':
        destino = lista[0];
        break;
      case 'End':
        destino = lista.at(-1);
        break;
      default:
        return; // otra tecla: no se toca (ni preventDefault, ni foco)
    }

    // preventDefault: evita que la flecha, Inicio o Fin desplacen la página.
    e.preventDefault();
    destino.focus();
  });
});