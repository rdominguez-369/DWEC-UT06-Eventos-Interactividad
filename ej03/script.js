
/**
 * Ejercicio 3 · El recorrido en un menú
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: registra manejadores de click en los cuatro niveles
 * de un menú (enlace, item, lista y menu) y anota en un registro por dónde
 * pasa el evento: burbujeo, captura opcional, stopPropagation y preventDefault.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias a los elementos.
  const registro = document.getElementById('registro');
  const capturar = document.getElementById('capturar');
  const parar = document.getElementById('parar');
  const btnLimpiar = document.getElementById('limpiar');

  /**
   * Añade una línea al registro.
   * @param {string} texto línea a añadir
   */
  function anotar(texto) {
    const li = document.createElement('li');
    li.textContent = texto; // Inserta texto sin interpretar etiquetas HTML.
    registro.append(li);
  }

  /**
   * Describe un evento: quién lo escucha (currentTarget), dónde se originó
   * (target) y en qué fase va (eventPhase: 1 captura, 2 objetivo, 3 burbujeo).
   * @param {string} fase 'captura' o 'burbujeo'
   * @param {Event} e evento recibido
   * @returns {string} la línea que se anota
   */
  function describir(fase, e) {
    return `${fase} · currentTarget=${e.currentTarget.id} · target=${e.target.id} · eventPhase=${e.eventPhase}`;
  }

  // 2. Burbujeo en los cuatro niveles.
  // Un bucle evita repetir el mismo código.
  ['enlace', 'item', 'lista', 'menu'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      anotar(describir('burbujeo', e));

      // Cancela la navegación sin detener la propagación.
      if (id === 'enlace') e.preventDefault();

      // Detiene el recorrido hacia lista y menu si la casilla está marcada.
      if (id === 'item' && parar.checked) {
        e.stopPropagation();
        anotar('⛔ stopPropagation() en item');
      }
    });
  });

  // 3. Captura en menu.
  // Se registra siempre y la casilla decide si se anota el evento.
  document.getElementById('menu').addEventListener('click', (e) => {
    if (capturar.checked) anotar(describir('captura', e));
  }, { capture: true });

  // 4. Vaciar el registro de eventos.
  btnLimpiar.addEventListener('click', () => registro.replaceChildren());
});
