/**
 * Ejercicio 1 · Marcador de baloncesto
 * Autor/a: Renzo Fabricio Domínguez Ibarra
 * Qué hace este fichero: gestiona el marcador de un partido de baloncesto.
 * Cada botón de puntos suma al equipo correspondiente, un historial permite
 * deshacer la última canasta y la página se pinta siempre a partir del
 * estado (nunca leyendo el texto del DOM).
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Referencias a los elementos (una sola vez, no en cada clic).
  // Se indexan con las mismas claves que usa data-equipo en los botones
  // ('local' / 'visitante'), así luego se elige el elemento con una clave.
  const salida = {
    local: document.getElementById("local"),
    visitante: document.getElementById("visitante"),
  };
  // La <section> de cada equipo es la que recibirá la clase "gana".
  const tarjeta = {
    local: document.getElementById("equipo-local"),
    visitante: document.getElementById("equipo-visitante"),
  };
  // Los seis botones de puntos: todos los que tienen el atributo data-puntos.
  const botonesPuntos = document.querySelectorAll("[data-puntos]");
  const btnDeshacer = document.getElementById("deshacer");
  const btnReiniciar = document.getElementById("reiniciar");
  const aviso = document.getElementById("aviso");

    // 2. El estado vive en datos, no en el DOM: los puntos de cada equipo y
  // la lista de canastas anotadas (para poder deshacer la última).
  const puntos = { local: 0, visitante: 0 };

  // Cada canasta guarda quién la anotó y cuántos puntos valió, porque para
  // deshacerla hacen falta los dos datos. Ej.: { equipo: 'local', puntos: 3 }
  const historial = [];

    /**
   * Pinta el estado en la página: el marcador de cada equipo, la clase "gana"
   * del que va por delante y el estado del botón "Deshacer".
   * Se llama después de cada cambio: los manejadores solo cambian el estado.
   */
  function pintar() {
    salida.local.textContent = puntos.local;
    salida.visitante.textContent = puntos.visitante;

    // toggle(clase, condición) pone la clase si la condición es true y la quita
    // si es false, así nunca queda una "gana" antigua. Con empate no gana nadie.
    tarjeta.local.classList.toggle('gana', puntos.local > puntos.visitante);
    tarjeta.visitante.classList.toggle('gana', puntos.visitante > puntos.local);

    btnDeshacer.disabled = historial.length === 0;
  }

  // 4. Los seis botones de puntos hacen lo mismo con datos distintos: se
  // registran en un bucle y los datos se leen de sus atributos data-*.
  botonesPuntos.forEach((boton) => {
    boton.addEventListener('click', () => {
      const equipo = boton.dataset.equipo;
      const valor = Number(boton.dataset.puntos);

      puntos[equipo] += valor;
      historial.push({ equipo, puntos: valor });

      aviso.textContent = `Canasta de ${valor} para el ${equipo}`;

      pintar();
    });
  });
  
    // 5. "Deshacer": saca la última canasta del historial y la resta de su equipo.
    btnDeshacer.addEventListener('click', () => {
    const ultima = historial.pop();           // quita y devuelve la última canasta
    puntos[ultima.equipo] -= ultima.puntos;   // resta lo que se había sumado
    aviso.textContent = `Canasta de ${ultima.puntos} del ${ultima.equipo} deshecha`;
    pintar();
  });

  // 6. "Reiniciar": vuelve al estado inicial. historial es const y no se puede
  // reasignar, así que se vacía poniendo su longitud a 0.
      btnReiniciar.addEventListener('click', () => {
      puntos.local = 0;
      puntos.visitante = 0;
      historial.length = 0;
      aviso.textContent = 'Partido reiniciado';
      pintar();
  });

  pintar(); // estado inicial: los botones y el marcador nacen coherentes
});

