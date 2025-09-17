//Suponga que un individuo desea invertir su capital en un banco y desea saber cuánto dinero ganará después de un mes si el banco paga a razón de 2% mensual.
let capital = 1500; // Capital inicial
let tasaInteres = 0.02; // 2% mensual
let ganancia = capital * tasaInteres;
let total = capital + ganancia;
console.log("La ganancia después de un mes es: $" + ganancia);
console.log("El total después de un mes es: $" + total);

//Leer un número e imprimir un mensaje en caso que sea par.
let numero = 4; // Ejemplo de número
if (numero % 2 === 0) {
    console.log("El número " + numero + " es par.");
} else {
    console.log("El número " + numero + " es impar.");
}

//Elabore un algoritmo que lea un número y si este es mayor o igual a 10 devuelva el triple de este.
let num = 12; // Ejemplo de número
if (num >= 10) {
    let triple = num * 3;
    console.log("El triple de " + num + " es: " + triple);
} else {
    console.log("El número " + num + " es menor que 10.");
}

//Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. Determinar cuánto pagará, con IVA incluido (19%), un cliente si la compra cumple con esta condición.
let precio = 1200000; // Precio del computador
let descuento = 0;
if (precio >= 1000000) {
    descuento = precio * 0.10;
}
let precioConDescuento = precio - descuento;
let iva = precioConDescuento * 0.19;
let totalPagar = precioConDescuento + iva;
console.log("El total a pagar, con IVA incluido, es: $" + totalPagar);

//Realizar un algoritmo que lea dos números e imprima la suma de los 2, en caso que el primero sea mayor al segundo
let numero1 = 8; // Primer número
let numero2 = 5; // Segundo número
if (numero1 > numero2) {
    let suma = numero1 + numero2;
    console.log("La suma de " + numero1 + " y " + numero2 + " es: " + suma);
} else {
    console.log("El primer número no es mayor que el segundo.");
}

//En un almacén se hace un 20% de descuento a los clientes cuya compra sea superior a $100.000. ¿Cuánto deberá pagar cada cliente?
let compra = 150000; // Monto de la compra
let descuentoAlmacen = 0;
if (compra > 100000) {
    descuentoAlmacen = compra * 0.20;
}
let totalCompra = compra - descuentoAlmacen;
console.log("El total a pagar después del descuento es: $" + totalCompra);

//Calcular el salario de un empleado, teniendo en cuenta que si el salario bruto es superior a $2.000.000, debe hacerse una retención del 10%.
let salarioBruto = 2500000; // Salario bruto del empleado
let retencion = 0;
if (salarioBruto > 2000000) {
    retencion = salarioBruto * 0.10;
}
let salarioNeto = salarioBruto - retencion;
console.log("El salario neto del empleado es: $" + salarioNeto);

//Leer un número e imprimir un mensaje en caso que sea múltiplo de 5.
let numMultiplo = 15; // Ejemplo de número
if (numMultiplo % 5 === 0) {
    console.log("El número " + numMultiplo + " es múltiplo de 5.");
} else {
    console.log("El número " + numMultiplo + " no es múltiplo de 5.");
}

//Leer la edad de una persona e imprimir un mensaje en caso que sea mayor de edad.
let edad = 20; // Ejemplo de edad
if (edad >= 18) {
    console.log("La persona es mayor de edad.");
} else {
    console.log("La persona es menor de edad.");
}

//Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. Determinar cuánto pagará, con IVA incluido (19%), un cliente cualquiera por la compra de una computadora.
let precioComputadora = 950000; // Precio del computador
let descuentoComputadora = 0;
if (precioComputadora >= 1000000) {
    descuentoComputadora = precioComputadora * 0.10;
}
let precioFinalComputadora = precioComputadora - descuentoComputadora;
let ivaComputadora = precioFinalComputadora * 0.19;
let totalPagarComputadora = precioFinalComputadora + ivaComputadora;
console.log("El total a pagar por la computadora, con IVA incluido, es: $" + totalPagarComputadora);

//Hacer un algoritmo que imprima el nombre de un artículo, clave, precio original y su precio con descuento. El descuento lo hace en base a la clave, si la clave es 01 el descuento es del 10% y si la clave es 02 el descuento es del 20% (solo existen dos claves).
let articulo = "Laptop"; // Nombre del artículo
let clave = "01"; // Clave del artículo
let precioOriginal = 2000000; // Precio original del artículo
let descuentoArticulo = 0;
if (clave === "01") {
    descuentoArticulo = precioOriginal * 0.10;
}
else if (clave === "02") {
    descuentoArticulo = precioOriginal * 0.20;
}
let precioConDescuentoArticulo = precioOriginal - descuentoArticulo;
console.log("Artículo: " + articulo);
console.log("Clave: " + clave);
console.log("Precio Original: $" + precioOriginal);
console.log("Precio con Descuento: $" + precioConDescuentoArticulo);

//Hacer un algoritmo que calcule el total a pagar por la compra de camisas. Si se compran tres camisas o más se aplica un descuento del 20% sobre el total de la compra y si son menos de tres camisas un descuento del 10%
let precioCamisa = 50000; // Precio por camisa
let cantidadCamisas = 4; // Cantidad de camisas compradas
let totalCamisas = precioCamisa * cantidadCamisas;
let descuentoCamisas = 0;
if (cantidadCamisas >= 3) {
    descuentoCamisas = totalCamisas * 0.20;
}
else {
    descuentoCamisas = totalCamisas * 0.10;
}
let totalPagarCamisas = totalCamisas - descuentoCamisas;
console.log("El total a pagar por las camisas, con descuento incluido, es: $" + totalPagarCamisas);

