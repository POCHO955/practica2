//Ejercicio 1: Conversión y suma de precios
// El programa debe pedir al usuario que ingrese tres precios en formato de texto (ejemplo:
// "12.5", "20.99", "30")

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Ingrese el primer precio (ejemplo: 12.5):", (precio1) => {
  rl.question("Ingrese el segundo precio (ejemplo: 20.99):", (precio2) => {
    rl.question("Ingrese el tercer precio (ejemplo: 30):", (precio3) => {
      const Number1 = parseFloat(precio1);
      const Number2 = parseFloat(precio2);
      const Number3 = parseFloat(precio3);
      const suma = Number1 + Number2 + Number3;
      console.log(`La suma de los precios es: ${suma}`);
      rl.close();
    });
  });
}); 