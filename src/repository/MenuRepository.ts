import { Produto } from "../util/model/Produto";

export interface MenuRepository {

    novoProduto(nomeProduto: string, codigoProduto: number, precoProduto: number, temEstoque: number): void
    listarProdutos(): void
    atualizarProduto(codigoProduto: number): void
    excluirProduto(codigoProduto: number): void
}






