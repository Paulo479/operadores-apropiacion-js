
const inicioInput = prompt("Ingrese el valor inicial del contador de visitas:");
let contador = parseFloat(inicioInput); 

console.log("Contador inicial:", contador);

contador += 25; 
console.log("Después de +25:", contador);

contador -= 10; 
console.log("Después de -10:", contador);


contador *= 2;  
console.log("Después de duplicar:", contador);

console.log("---------------------------------------");
console.log("El valor final del contador es:", contador); 
console.log("---------------------------------------");