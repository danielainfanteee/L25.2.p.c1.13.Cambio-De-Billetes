export default class Cl_Cliente {
    private nombre: string;
    public billeteACambiar: number;
    public cambioBillete100: number;
    public cambioBillete50: number;
    public cambioBillete20: number;
    public cambioBillete10: number;

    constructor (n: string, b: number, b100: number, b50: number, b20: number, b10: number) {
        this.nombre = n;
        this.billeteACambiar = b;
        this.cambioBillete100 = b100;
        this.cambioBillete50 = b50;
        this.cambioBillete20 = b20;
        this.cambioBillete10 = b10;
    }

    set nom (n: string) {
        this.nombre = n;
    }

    get nom (): string {
        return this.nombre;
    }

    set billete (b: number) {
        this.billeteACambiar = b;
    }

    get billete (): number {
        return this.billeteACambiar;
    }

    set billete100 (b100: number) {
        this.cambioBillete100 = b100;
    }

    get billete100 (): number {
        return this.cambioBillete100;
    }
    set billete50 (b50: number) {
        this.cambioBillete50 = b50;
    }

    get billete50 (): number {
        return this.cambioBillete50;
    }

    set billete20 (b20: number) {
        this.cambioBillete20 = b20;
    }

    get billete20 (): number {
        return this.cambioBillete20;
    }

    set billete10 (b10: number) {
        this.cambioBillete10 = b10;
    }

    get billete10 (): number {
        return this.cambioBillete10;
    } 

    cantBilletesLlevados(): number {
        return this.cambioBillete100 + this.cambioBillete50 + this.cambioBillete20 + this.cambioBillete10;
    }
}