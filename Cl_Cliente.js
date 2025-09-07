export default class Cl_Cliente {
    constructor(n, b, b100, b50, b20, b10) {
        this.nombre = n;
        this.billeteACambiar = b;
        this.cambioBillete100 = b100;
        this.cambioBillete50 = b50;
        this.cambioBillete20 = b20;
        this.cambioBillete10 = b10;
    }
    set nom(n) {
        this.nombre = n;
    }
    get nom() {
        return this.nombre;
    }
    set billete(b) {
        this.billeteACambiar = b;
    }
    get billete() {
        return this.billeteACambiar;
    }
    set billete100(b100) {
        this.cambioBillete100 = b100;
    }
    get billete100() {
        return this.cambioBillete100;
    }
    set billete50(b50) {
        this.cambioBillete50 = b50;
    }
    get billete50() {
        return this.cambioBillete50;
    }
    set billete20(b20) {
        this.cambioBillete20 = b20;
    }
    get billete20() {
        return this.cambioBillete20;
    }
    set billete10(b10) {
        this.cambioBillete10 = b10;
    }
    get billete10() {
        return this.cambioBillete10;
    }
    cantBilletesLlevados() {
        return this.cambioBillete100 + this.cambioBillete50 + this.cambioBillete20 + this.cambioBillete10;
    }
}
