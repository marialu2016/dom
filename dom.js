//Caso en el que selecciona el primer párrafo:
/*let parrafo = document.querySelector("p");
parrafo.style.color = "black";*/
//Caso el el que selecciona todos los párrafos:
let parrafos = document.querySelectorAll("p");
//parrafos.forEach(parrafo => parrafo.style.color = "brown");
/*for (let p of parrafos){
    p.style.color = "violet";
}*/
for (i=0; i<parrafos.length;i++){
    if (i===0){
        parrafos[i].style.color = "red";
    }if (i===1){
        parrafos[i].style.color = "yellow";
    }
}
let fondo = document.querySelector(".fondo");
fondo.style.backgroundColor = "black";
