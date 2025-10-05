
const nota1Input = prompt("Ingrese la Nota 1:");
const nota1 = parseFloat(nota1Input); 

const nota2Input = prompt("Ingrese la Nota 2:");
const nota2 = parseFloat(nota2Input);

const nota3Input = prompt("Ingrese la Nota 3:");
const nota3 = parseFloat(nota3Input);

const cantidadNotas = 3;

const sumaNotas = nota1 + nota2 + nota3;
const promedioFinal = sumaNotas / cantidadNotas;

console.log("---------------------------------------");
console.log(`Notas ingresadas: ${nota1}, ${nota2}, ${nota3}`);
console.log("Suma de las notas:", sumaNotas);
console.log("El promedio del estudiante es:", promedioFinal); 
console.log("---------------------------------------");