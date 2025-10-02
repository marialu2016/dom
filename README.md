Ejercicios de Manipulación del DOM en JavaScript

Este repositorio contiene ejemplos prácticos para comprender y ejercitar el uso de JavaScript en la manipulación del DOM (Document Object Model). Los ejercicios trabajan con conceptos básicos como getElementById, querySelector, querySelectorAll, textContent e innerHTML.

Contenido
1. TextContent vs InnerHTML (cambiartexto.html + dom2.js)

Se muestra la diferencia entre:

textContent: devuelve el contenido de texto de un nodo como texto plano, sin procesar etiquetas HTML.

innerHTML: permite interpretar el contenido como código HTML, lo que hace posible insertar etiquetas dentro del texto

cambiartexto

.

Ejemplo: se cambia el título (h1) para incluir una palabra en cursiva mediante innerHTML.

Se agrega un nuevo párrafo dinámicamente con createElement y appendChild

dom2

.

2. Uso de Query Selector (queryselector.html + dom.js)

Se utiliza querySelector para seleccionar un único elemento (el primero que coincide con un selector CSS).

Se utiliza querySelectorAll para seleccionar múltiples elementos (NodeList) y recorrerlos con bucles o forEach

dom

.

Ejemplos:

Cambiar el color del primer párrafo a rojo y el segundo a amarillo.

Cambiar el fondo de un elemento con clase .fondo

queryselector

.

Temas trabajados

Selección de elementos del DOM por:

ID → getElementById

Clase / Selector CSS → querySelector, querySelectorAll

Modificación de:

Contenido (textContent, innerHTML)

Atributos (setAttribute)

Estilos CSS (style.color, style.backgroundColor)

Creación dinámica de elementos con createElement y appendChild.

Objetivo

Estos ejercicios permiten afianzar el manejo del DOM y sentar las bases para proyectos más avanzados en JavaScript, donde la interacción con elementos HTML es clave para la construcción de interfaces dinámicas.
