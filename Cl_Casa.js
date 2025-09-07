export default class Cl_Casa {
    constructor(cIB10, cIB20, cIB50, cIB100) {
        this.cantIniBill10 = cIB10;
        this.cantIniBill20 = cIB20;
        this.cantIniBill50 = cIB50;
        this.cantIniBill100 = cIB100;
        this.acTotalCambiado = 0.0;
        this.acBilletes50 = 0;
        this.acBilletes20 = 0;
        this.acBilletes10 = 0;
        this.acBilletes100 = 0;
    }
    set cantidadIniBill10(cIB10) {
        this.cantIniBill10 = cIB10;
    }
    get cantidadIniBill10() {
        return this.cantIniBill10;
    }
    set cantidadIniBill20(cIB20) {
        this.cantIniBill20 = cIB20;
    }
    get cantidadIniBill20() {
        return this.cantIniBill20;
    }
    set cantidadIniBill50(cIB50) {
        this.cantIniBill50 = cIB50;
    }
    get cantidadIniBill50() {
        return this.cantIniBill50;
    }
    set cantidadIniBill100(cIB100) {
        this.cantIniBill100 = cIB100;
    }
    get cantidadIniBill100() {
        return this.cantIniBill100;
    }
    procesarCliente(c) {
        this.acTotalCambiado += c.billeteACambiar;
        this.acBilletes50 += c.cambioBillete50;
        this.acBilletes20 += c.cambioBillete20;
        this.acBilletes10 += c.cambioBillete10;
        this.acBilletes100 += c.cambioBillete100;
    }
    montoCambiado() {
        return this.acTotalCambiado;
    }
    cantFinalBilletes50() {
        return this.cantIniBill50 - this.acBilletes50;
    }
    cantFinalBilletes20() {
        return this.cantIniBill20 - this.acBilletes20;
    }
    cantFinalBilletes10() {
        return this.cantIniBill10 - this.acBilletes10;
    }
    cantFinalBilletes100() {
        return this.cantIniBill100 - this.acBilletes100;
    }
}
