import { Produto } from "./Produto";

export class Vela extends Produto {
    constructor(nomeProduto: string, codigoProduto: number, estoque: number = 5) {
        super(nomeProduto, codigoProduto, 19.90, estoque);
    }
}