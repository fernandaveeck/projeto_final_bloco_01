import { Produto } from "./Produto";

export class Vela extends Produto {
    constructor(nomeProduto: string, codigoProduto: number, precoProduto: number, temEstoque: number) {
        super(nomeProduto, codigoProduto, precoProduto = 19.90, temEstoque);
    }
}