console.log("Prueba");

//Ejer1
console.log(document.getElementById("tablon").childElementCount);


//Ejer2
for (const h of document.getElementsByTagName("h3")) {
    console.log(h);
}


//Ejer3
console.log(document.getElementsByName("categoria")[0].options.length);


//Ejer4
let noExiste = document.getElementById("NoExiste");
console.log(noExiste);


//Ejer5
console.log(document.querySelector(".anuncios").children.length);


//Ejer6
const anunciosLista = document.querySelectorAll('[data-cat="venta"]');
for (a of anunciosLista) {
    a.classList.add("marcado");
}