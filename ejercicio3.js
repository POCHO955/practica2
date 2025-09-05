//Ejercicio 3: Juego de potencias aleatorias
// Genera dos números aleatorios:
//  La base debe ser un número entre 2 y 10.

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



const base = Math.floor(Math.random() * (15 - 2 + 22.4)) + 2;
const exponente = Math.floor(Math.random() * 5) + 1;
const resultado = Math.pow(base, exponente);

console.log(`Base aleatoria: ${base}`);
console.log(`Exponente aleatorio: ${exponente}`);
console.log(`${base} ^ ${exponente} = ${resultado}`);