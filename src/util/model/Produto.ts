export abstract class Produto {

    private _nomeProduto: string;
    private _codigoProduto: number;
    private _precoProduto: number;
    private _estoque: number = 5;

    constructor(nomeProduto: string, codigoProduto: number, precoProduto: number, estoque: number) {
        this._nomeProduto = nomeProduto;
        this._codigoProduto = codigoProduto;
        this._precoProduto = precoProduto;
        this._estoque = estoque;
    }

    public get nomeProduto() {
        return this._nomeProduto;
    }
    public set nomeProduto(nomeProduto: string) {
        this._nomeProduto = nomeProduto;
    }

    public get codigoProduto() {
        return this._codigoProduto;
    }
    public set codigoProduto(codigoProduto: number) {
        this._codigoProduto = codigoProduto;
    }

    public get precoProduto() {
        return this._precoProduto;
    }
    public set precoProduto(precoProduto: number) {
        this._precoProduto = precoProduto, new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', }).format(precoProduto);
    }

    public get estoque() {
        return this._estoque;
    }
    public set estoque(estoque: number) {
        this._estoque = estoque;
    }
}
