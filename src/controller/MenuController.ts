import { MenuRepository } from "../repository/MenuRepository";
import { Produto } from "../util/model/Produto";
import { Vela } from "../util/model/Vela";
import { Incenso } from "../util/model/Incenso";
import readlinesynce = require('readline-sync');

export class MenuController implements MenuRepository {
    private listaProdutos: Produto[] = [];
    private codigo: number = 0;

    private gerarCodigo(): number {
        return ++this.codigo;
    }
    private buscarNoArray(codigo: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.codigoProduto === codigo) {
                return produto;
            }
        }
        return null;
    }
    novoProduto(nomeProduto: string, codigoProduto: number, tipoProduto: number, estoque: number): void {
        let codigo;
        if (codigoProduto > 0) {
            codigo = codigoProduto;
        } else {
            codigo = this.gerarCodigo();
        }

        console.log("\nTipo do produto:");
        console.log("1 - Vela (R$ 19,90)");
        console.log("2 - Incenso (R$ 9,90)");
        const tipo = readlinesynce.questionInt("Escolha (1 ou 2): ");

        let produto: Produto;

        if (tipo === 1) {
            produto = new Vela(nomeProduto, codigo, estoque);
            tipoProduto = 1
        } else if (tipo === 2) {
            produto = new Incenso(nomeProduto, codigo, estoque);
            tipoProduto = 2
        } else {
            console.log("\nTipo de produto inválido, por favor digite 1 ou 2.");
            return;
        }
        this.listaProdutos.push(produto);
        console.log(`\nProduto "${nomeProduto}" (código: ${codigo}) cadastrado com sucesso!`);
    }

    listarProdutos(): void {
        console.log("\n****************************************");
        console.log("               NEW AROMAS                ");
        console.log("****************************************");
        console.log("              - CATÁLOGO -              ");

        if (this.listaProdutos.length === 0) {
            console.log("\n   Nenhum produto cadastrado ainda.    ");
        } else {
            for (let produto of this.listaProdutos) {
                produto.visualizar();
            }
        }

        console.log("\n****************************************");
    }

    atualizarProduto(codigoProduto: number): void {
        let produto = this.buscarNoArray(codigoProduto);

        if (produto != null) {
            console.log(`\nAtualizando: ${produto.nomeProduto}`);

            const novoNome = readlinesynce.question(`Novo nome (${produto.nomeProduto}): `) || produto.nomeProduto;
            const novoEstoque = readlinesynce.questionInt(`Novo estoque (${produto.estoque}): `);

            produto.nomeProduto = novoNome;
            if ((novoEstoque)) produto.estoque = novoEstoque;

            console.log("\nProduto atualizado com sucesso!");
        } else {
            console.log(`\nProduto com codigo ${codigoProduto} não encontrado!`);
        }
    }

    excluirProduto(codigoProduto: number): void {
        let produto = this.buscarNoArray(codigoProduto);

        if (produto != null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(produto), 1);
            console.log(`\nProduto "${produto.nomeProduto}" excluído com sucesso!`);
        } else {
            console.log(`\nProduto com codigo ${codigoProduto} não encontrado!`);
        }
    }
}
