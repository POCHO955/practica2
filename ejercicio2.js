//Ejercicio 2: Estadísticas de una lista de números
// Solicita al usuario que ingrese una serie de números enteros separados por espacios.

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese una serie de números enteros separados por espacios: ", (input) => {
  const numeros = input.trim().split(" ").map(Number);
  if (numeros.some(isNaN)) {
    console.log("Error: Ingresa solo números válidos separados por espacios.");
  } else {

    const mayor = Math.max(...numeros);
    const menor = Math.min(...numeros);
    const suma = numeros.reduce((acc, val) => acc + val, 0);
    const promedio = suma / numeros.length;

    console.log(`Número mayor: ${mayor}`);
    console.log(`Número menor: ${menor}`);
    console.log(`Promedio: ${promedio.toPrecision(3)}`);
    }

  rl.close();
});