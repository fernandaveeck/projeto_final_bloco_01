export abstract class Produto {
    private _nomeProduto: string;
    private _codigoProduto: number;
    private _precoProduto: number;
    private _estoque: number;

    constructor(nomeProduto: string, codigoProduto: number, precoProduto: number, estoque: number = 5) {
        this._nomeProduto = nomeProduto;
        this._codigoProduto = codigoProduto;
        this._precoProduto = precoProduto;
        this._estoque = estoque;
    }

    public get nomeProduto(): string {
        return this._nomeProduto;
    }
    public set nomeProduto(value: string) {
        this._nomeProduto = value;
    }

    public get codigoProduto(): number {
        return this._codigoProduto;
    }
    public set codigoProduto(value: number) {
        this._codigoProduto = value;
    }

    public get precoProduto(): number {
        return this._precoProduto;
    }
    public set precoProduto(value: number) {
        this._precoProduto = value;
    }

    public get estoque(): number {
        return this._estoque;
    }
    public set estoque(value: number) {
        this._estoque = value;
    }

    public visualizar(): void {
        console.log(`\nCOD: ${this._codigoProduto} - ${this._nomeProduto}: R$ ${this._precoProduto.toFixed(2)} (${this._estoque} em estoque)`);
    }
}