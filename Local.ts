export class Local {
    //Atributos privados: só a propria classe acesa
    private _nome: string;
    private _rua: string;
    private _bairro: string;
    private _numero: string;

    constructor(nome: string, rua: string, bairro: string, numero: string) {
        this._nome = nome;
        this._rua = rua;
        this._bairro = bairro;
        this._numero = numero;
    }

    //gettersd para ler os atributos privados sem alterar eles diretamente
    get nome(): string {
        return this._nome;
    }
    get rua(): string {
        return this._rua;
    }
    get bairro(): string {
        return this._bairro;
    }
    get numero(): string {
        return this._numero;
    }

    enderecoCompleto(): string {
        return ` ${this._nome} - ${this._rua}, ${this._numero} - ${this._bairro}`;
    }
}