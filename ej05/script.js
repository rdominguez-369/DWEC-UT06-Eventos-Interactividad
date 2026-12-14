/**
 * Ejercicio 5 · Películas favoritas
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: gestiona una lista de películas con un único manejador
 * de click delegado en la lista (favorita, subir, quitar), añade películas
 * nuevas desde un formulario y mantiene el contador de favoritas.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Referencias: se buscan una sola vez al cargar.
  const form = document.getElementById('form-peli');
  const titulo = document.getElementById('titulo');
  const lista = document.getElementById('peliculas');
  const favoritas = document.getElementById('favoritas');

  /**
   * Recuenta las películas marcadas como favoritas y pinta el total.
   * @returns {void}
   */
  function contarFavoritas() {
    // Se cuenta desde el DOM porque la clase fav ya es la fuente de verdad aquí.
    favoritas.textContent = lista.querySelectorAll('li.fav').length;
  }

  /**
   * Crea un botón con un icono dentro, como los de la plantilla.
   * @param {string} accion valor de data-accion
   * @param {string} icono carácter que se muestra
   * @param {string} etiqueta texto accesible (aria-label)
   * @returns {HTMLButtonElement}
   */
  function crearBotonIcono(accion, icono, etiqueta) {
    const boton = document.createElement('button');
    boton.type = 'button'; // dentro de la lista no debe enviar nada
    boton.dataset.accion = accion;
    // El icono no tiene significado propio: el lector de pantalla lee el aria-label.
    boton.setAttribute('aria-label', etiqueta);
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    span.textContent = icono;
    boton.append(span);
    return boton;
  }

  /**
   * Crea un li de película con la misma estructura que las de partida.
   * @param {string} nombre título de la película
   * @returns {HTMLLIElement}
   */
  function crearPelicula(nombre) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    // textContent: el título es texto del usuario, nunca HTML.
    span.textContent = nombre;

    const favorita = document.createElement('button');
    favorita.type = 'button';
    favorita.dataset.accion = 'favorita';
    favorita.setAttribute('aria-pressed', 'false'); // estado inicial: no favorita
    favorita.textContent = 'Favorita';

    li.append(
      span,
      favorita,
      crearBotonIcono('subir', '↑', `Subir ${nombre}`),
      crearBotonIcono('quitar', '✕', `Quitar ${nombre}`)
    );
    return li;
  }

  // 2. Delegación: UN solo listener en la lista sirve para las películas actuales
  // y para las que se añadan después, sin registrar nada nuevo.
  lista.addEventListener('click', (e) => {
    // closest sube desde donde se hizo clic (puede ser el icono) hasta el botón.
    const boton = e.target.closest('[data-accion]');
    // Guarda: ignora clics fuera de un botón o de botones ajenos a esta lista.
    if (!boton || !lista.contains(boton)) return;

    const fila = boton.closest('li');

    switch (boton.dataset.accion) {
      case 'favorita': {
        // toggle devuelve true si la clase quedó puesta: sirve para aria-pressed.
        const esFavorita = fila.classList.toggle('fav');
        boton.setAttribute('aria-pressed', esFavorita);
        contarFavoritas();
        break;
      }
      case 'subir': {
        const anterior = fila.previousElementSibling;
        // Si es la primera no hay anterior y no se hace nada.
        if (anterior) {
          anterior.before(fila);
          // Mover el nodo hace perder el foco: se devuelve al mismo botón.
          boton.focus();
        }
        break;
      }
      case 'quitar':
        fila.remove();
        contarFavoritas();
        break;
    }
  });

  // 3. Alta de películas: el envío nativo se cancela y se crea la fila por código.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // trim: un título de solo espacios no es un título.
    const nombre = titulo.value.trim();
    if (nombre === '') return;
    lista.append(crearPelicula(nombre));
    form.reset();
    titulo.focus(); // permite seguir añadiendo sin usar el ratón
  });

  // Estado inicial coherente aunque la plantilla cambiase.
  contarFavoritas();
});