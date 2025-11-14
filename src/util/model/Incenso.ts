import { Produto } from "./Produto";

export class Incenso extends Produto {
    constructor(nomeProduto: string, codigoProduto: number, estoque: number = 5) {
        super(nomeProduto, codigoProduto, 9.90, estoque);
    }
}