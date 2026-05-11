let nom = "Joan";
let numero = 18;

// console.log(nom);
// console.log(`El teu nom és ${nom}`);

// console.log(numero);
// console.log(`Tens ${numero} anys`);

// Array

let fruita = ["maduixes", "pomes", "meló", "cireres"];

// console.log(fruita);
// console.log(fruita[0]);
// console.log(fruita[1]);
// console.log(fruita[2]);
// console.log(fruita[3]);

// Farem un bucle per recorrer l'array

// for(i=0; i < fruita.length; i++){
//     console.log(fruita[i]);
// }

let oficina = ["cadira", "taula", "pantalla", "boli", "impressora"];


// Afegir elements a l'array
// Final
oficina.push("paperera");
// Inici
oficina.unshift("teclat");


// for(i=0; i < oficina.length; i++){
//     console.log(oficina[i]);
// }

// Esborrar elements
// Final
oficina.pop();
// Inici
oficina.shift();

// for(i=0; i < oficina.length; i++){
//     console.log(oficina[i]);
// }

// ******* SEGON EXERCICI *******

document.getElementById("afegir").addEventListener("click", afegir);

let array_coses = [];

function afegir(){

   let element = prompt("Escriu que tens a casa");
   

   array_coses.push(element);
   //    console.log(array_coses);

   document.getElementById("llista").innerHTML = `<p>${element}</p>`;

}


document.getElementById("consulta").addEventListener("click", consulta);

function consulta(){

    document.getElementById("llista").innerHTML += "";

    for(1=0; i < array_coses.length; i++){
    document.getElementById("llista").innerHTML += `<p>${array_coses[i]}</p>`;
    }   
   

}