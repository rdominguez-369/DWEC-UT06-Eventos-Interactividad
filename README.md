# DWEC · UT06 · Eventos e interactividad

Ejercicios y práctica de la **UT6 · Eventos e interactividad** del módulo **0612 Desarrollo web en entorno cliente** (2.º DAW, curso 2026/27). Solo HTML, CSS y JavaScript, sin librerías ni frameworks.

## Autoría y reconocimiento

- **Plantillas originales** (los `index.html` de partida y `base.css`): profesora **Marcela Bordolini**, proporcionadas para las actividades del módulo. El código original no es de mi autoría.
- **Implementaciones en JavaScript** (el `script.js` de cada carpeta): trabajo propio de **Renzo Fabricio Domínguez Ibarra**, alumno de 2.º DAW.
- Los HTML de partida y el archivo base.css se publican con autorización de la profesora.

## Estructura

```text
.
├── base.css          # Estilos comunes (plantilla de la profesora)
├── ej01/			   
├── ej02/
├── ej03/
├── ej04/
├── ej05/
├── ej06/
├── ej07/
├── ej08/     
├── practica/         # Práctica evaluable: index.html + script.js
├── .gitignore
└── README.md
```

Cada carpeta de ejercicios (`ej01` a `ej08`) y la carpeta
`practica` contienen su correspondiente `index.html` y `script.js`.

Cada `index.html` enlaza `../base.css`, por lo que se debe
conservar esta estructura de directorios.

## Cómo ejecutarlo

1. Abrir esta carpeta en Visual Studio Code.
2. Clic derecho en el `index.html` de un ejercicio → **Open with Live Server**.
3. Abrir la consola del navegador (F12) y comprobar que no hay errores.

## Contenido

| Carpeta | Tema | Técnicas principales | Estado |
|---|---|---|---|
| `ej01` | Marcador de baloncesto | addEventListener, dataset, estado, historial | Completado |
| `ej02` | Panel de eventos del lienzo | Objeto event, preventDefault, teclado | Completado |
| `ej03` | El recorrido en un menú | Captura y burbujeo, stopPropagation | Completado |
| `ej04` | Reserva de mesa | input, change, focusin/focusout, submit | Completado |
| `ej05` | Películas favoritas | Delegación, closest, aria-pressed | Completado |
| `ej06` | Autoguardado de apuntes | Antirrebote con setTimeout | Completado |
| `ej08` | Centro de avisos | CustomEvent, AbortController | Completado |
| `ej07` | Preguntas frecuentes en acordeón | aria-expanded, teclado, foco | Completado |
| `practica` | Tablero de tareas | Estado + render(), delegación, CustomEvent | Completado |

## Convenciones de código

- Los manejadores se registran con `addEventListener`, nunca con atributos `onclick`.
- Los textos del usuario se escriben con `textContent`, nunca con `innerHTML`.
- Cada fichero lleva cabecera, JSDoc en cada función y comentarios que explican el porqué.
- Un commit por ejercicio o bloque funcional, con mensaje descriptivo.
