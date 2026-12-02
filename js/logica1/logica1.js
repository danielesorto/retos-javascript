/*let mensaje="Hola mundo";
let nombre="Daniel Flores"; //String
let edad=25; //Number
let precio=30.45;
let trabaja=true;
let datos=[1,2,3];
let otro={ nombre:"Roberto"}
console.log(mensaje);
console.log(typeof(datos));*/

//ejemplo 1.
//Datos Entrada
const total=Number(prompt("Ingrese el monto de la cuenta($):"));
const porcentajePropina=Number(prompt("Ingrese el % de propina a cobrar"));
//Proceso
const propina=total*(porcentajePropina/100);
const totalPagar=total+propina;

//Salida
console.log(`Propia: $${propina.toFixed(2)}`);
console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);

