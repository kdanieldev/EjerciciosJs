console.log("Hola");
//Ejer 1
const numeros1 = [2, 5, 8, 10, 3];
const numerosDupli = numeros1.map(n => n * 2);
console.log(numerosDupli);


//Ejer 2
const numeros2 = [1, 4, 7, 8, 12, 15, 20];
const numerosPares = numeros2.filter(n => n % 2 === 0);
console.log(numerosPares);


//Ejer 3
const numeros3 = [10, 20, 30, 40, 50];
const numerosSuma = numeros3.reduce((acumulador, numero) => acumulador + numero);
console.log(numerosSuma);


//Ejer4
const nombres4 = ["Ana", "Pedro", "Lucía", "Marcos"];
const nombresMayus = nombres4.map(n => n.toUpperCase());
console.log(nombresMayus);


//Ejer5
const palabras5 = [
    "sol", "ventana", "mesa",
    "ordenador", "casa", "teclado"
];
const palabrasLetras = palabras5.filter(p => p.length > 5);
console.log(palabrasLetras);


// Ejer6
const numeros6 = [5, 12, 18, 25, 30, 8];
const numMayor = numeros6.find(n => n > 20);
console.log(numMayor);


//Ejer7
const numeros7 = [4, 8, 15, -3, 20];
const numNegativo = numeros7.some(n => n < 0);
console.log(numNegativo);


//Ejer8
const notas8 = [7, 8, 5, 9, 4, 6];
const comprobarNotas = notas8.every(n => n >= 5)
console.log(comprobarNotas);


//EJer9
const colores = ["rojo", "azul", "verde", "amarillo"];
const verde = colores.includes("verde");
console.log(verde);


//Ejer10
const notas10 = [6, 8, 4, 10, 7];
const mediaAritmetica = notas10.reduce((acumulador, nota) => acumulador + nota);
const media = mediaAritmetica / notas10.length;
console.log(media);


//Ejer11
const palabras11 = ["JavaScript", "HTML", "CSS", "React"];
const numCaracteres = palabras11.map(p => p.length);
console.log(numCaracteres);


//Ejer12
const frutas1 = ["manzana", "pera", "kiwi", "naranja"];
const frutas2 = ["plátano", "kiwi", "manzana", "uva"];
const frutasComun = frutas1.filter(f => frutas2.includes(f));
console.log(frutasComun);


//Ejer13
const numeros13 = [1, 2, 3, 4, 5, 6, 7, 8];
const numerosCuadrados = numeros13.filter(n => n % 2 === 0).map(n => n * n);
console.log(numerosCuadrados);


//Ejer14
const frutas = [
    "manzana", "pera", "manzana",
    "kiwi", "pera", "manzana"
];






//window.setTimeout(() => prompt("Introduce nombre:"), 3000);

