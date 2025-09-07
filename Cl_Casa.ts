import Cl_Cliente from "./Cl_Cliente";

export default class Cl_Casa {
    private cantIniBill10: number;
    private cantIniBill20: number;
    private cantIniBill50: number;
    private cantIniBill100: number;
    private acTotalCambiado: number;
    private acBilletes50: number;
    private acBilletes20: number;
    private acBilletes10: number;
    private acBilletes100: number;

    constructor (cIB10: number, cIB20: number, cIB50: number, cIB100: number){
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

    set cantidadIniBill10 (cIB10: number) {
        this.cantIniBill10 = cIB10;
    }

    get cantidadIniBill10(): number {
        return this.cantIniBill10;
    }

    set cantidadIniBill20 (cIB20: number) {
        this.cantIniBill20 = cIB20;
    }

    get cantidadIniBill20(): number {
        return this.cantIniBill20;
    }

    set cantidadIniBill50 (cIB50: number) {
        this.cantIniBill50 = cIB50;
    }

    get cantidadIniBill50(): number {
        return this.cantIniBill50;
    }

    set cantidadIniBill100 (cIB100: number) {
        this.cantIniBill100 = cIB100;
    }

    get cantidadIniBill100(): number {
        return this.cantIniBill100;
    }

    procesarCliente (c: Cl_Cliente): void {
        
        this.acTotalCambiado += c.billeteACambiar;

        this.acBilletes50 += c.cambioBillete50;
        this.acBilletes20 += c.cambioBillete20;
        this.acBilletes10 += c.cambioBillete10;
        this.acBilletes100 += c.cambioBillete100;
    }

    montoCambiado(): number {
        return this.acTotalCambiado;
    }

    cantFinalBilletes50(): number {
        return this.cantIniBill50 - this.acBilletes50;
    }

    cantFinalBilletes20(): number {
        return this.cantIniBill20 - this.acBilletes20;
    }

    cantFinalBilletes10(): number {
        return this.cantIniBill10 - this.acBilletes10;
    }

    cantFinalBilletes100(): number {
        return this.cantIniBill100 - this.acBilletes100;
    }

}


