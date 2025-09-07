/* La casa de moneda abre con cierta cantidad de cada billete para cambio (1: $10, 2: $20, 3: $50),
y llegan los clientes buscando sencillo; ejemplo: Traen uno de $100 y se llevan 1 de $50, 2 de $20
y 1 de $10. Se conoce por la casa la cantidad inicial de los billetes para cambio, y por cada cliente
el billete a cambiar (i. $100, ii, $50, iii, $20) y la cantidad correcta de cada billete que desea
para el cambio que recibirá. Se desea conocer por cada cliente: 
a) La cantidad de billetes que se lleva.

Y por un día de servicios en la casa:
b) El monto total cambiado.
c) La cantidad que le queda por cada tipo de billete para cambio, incluyendo los de $100.

La casa informa que, por ejemplo, el día anterior se comenzó con 20 billetes de $10, 10 de $20 y 6 de $50,
y se procesaron los siguientes registros: (Nombre, billete, cambio de 50, cambio de 20, cambio de 10):

(Luis, 100, 2, 0, 0)
(Ana, 50, 0, 2, 1)
(José, 100, 0, 4, 2)
(Carmen, 20, 0, 0, 2)
(Eva, 50, 0, 1, 3) */

import Cl_Cliente from "./Cl_Cliente";
import Cl_Casa from "./Cl_Casa";

let cliente1: Cl_Cliente = new Cl_Cliente("Luis", 100, 0, 2, 0, 0);
let cliente2: Cl_Cliente = new Cl_Cliente("Ana", 50, 0, 0, 2, 1);
let cliente3: Cl_Cliente = new Cl_Cliente("José", 100, 0, 0, 4, 2);
let cliente4: Cl_Cliente = new Cl_Cliente("Carmen", 20, 0, 0, 0, 2);
let cliente5: Cl_Cliente = new Cl_Cliente("Eva", 50, 0, 0, 1, 3);

let casa: Cl_Casa = new Cl_Casa(20, 10, 6, 2);
casa.procesarCliente(cliente1);
casa.procesarCliente(cliente2);
casa.procesarCliente(cliente3);
casa.procesarCliente(cliente4);
casa.procesarCliente(cliente5);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> CLIENTES </h1>`;
    salida.innerHTML += `<p> Luis se lleva ${cliente1.cantBilletesLlevados()} billetes </p>`;
    salida.innerHTML += `<p> Ana se lleva ${cliente2.cantBilletesLlevados()} billetes </p>`;
    salida.innerHTML += `<p> José se lleva ${cliente3.cantBilletesLlevados()} billetes </p>`;
    salida.innerHTML += `<p> Carmen se lleva ${cliente4.cantBilletesLlevados()} billetes </p>`;
    salida.innerHTML += `<p> Eva se lleva ${cliente5.cantBilletesLlevados()} billetes </p>`;
    salida.innerHTML += `<h1> CASA DE CAMBIO </h1>`;
    salida.innerHTML += `<p> Se cambiaron $${casa.montoCambiado()}</p>`;
    salida.innerHTML += `<p> Quedaron ${casa.cantFinalBilletes100()} billetes de $100 </p>`;
    salida.innerHTML += `<p> Quedaron ${casa.cantFinalBilletes50()} billetes de $50 </p>`;
    salida.innerHTML += `<p> Quedaron ${casa.cantFinalBilletes20()} billetes de $20 </p>`;
    salida.innerHTML += `<p> Quedaron ${casa.cantFinalBilletes10()} billetes de $10 </p>`;
} else {
    console.log("Elemento no encontrado");
}