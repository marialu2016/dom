let titulo = document.getElementById("titulo");
//titulo.textContent = "Qué son textContent e innerHTML?"
titulo.innerHTML = "Qué son  <i>textContent e innerHTML</i>?"
titulo.setAttribute("class", "fondo");
let nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un nuevo párrafo";
document.body.appendChild(nuevoParrafo);