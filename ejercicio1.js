
const baseInput = prompt("Ingrese la longitud de la base del terreno en metros:");
const base = parseFloat(baseInput); 

const alturaInput = prompt("Ingrese la altura del terreno en metros:");
const altura = parseFloat(alturaInput); 

const area = base * altura;

const perimetro = 2 * (base + altura);

console.log("---------------------------------------");
console.log(`Cálculos para Base = ${base}m y Altura = ${altura}m`);
console.log("El ÁREA del terreno es:", area, "m²");
console.log("El PERÍMETRO para cercar es:", perimetro, "m");
console.log("---------------------------------------");