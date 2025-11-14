import readlinesynce = require('readline-sync');
import { MenuController } from './src/controller/MenuController';

export function main() {

    const menu = new MenuController();

    let opcao: number;

    while (true) {
        console.log("\n****************************************");
        console.log("                NEW AROMAS               ");
        console.log("****************************************");
        console.log("         ENTRE COM A OPCAO DESEJADA      ");
        console.log("\n1 - Ver catálogo                       ");
        console.log("2 - Adicionar Novo Produto               ");
        console.log("3 - Atualizar Produto                    ");
        console.log("4 - Excluir Produto                      ");
        console.log("5 - Sair                                 ");
        console.log("\n****************************************");
        opcao = readlinesynce.questionInt("\nDigite a opcao desejada: ")

        if (opcao == 5) {
            console.log("\nSistema Encerrado.");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("Ver catálogo");
                menu.listarProdutos()

                break;

            case 2:
                console.log("Digite o nome (Vela/Icenso), o aroma de seu produto e a quantidade no estoque!");
                const nome = readlinesynce.question("Nome: ");
                const estoque = readlinesynce.questionInt("Estoque: ");
                menu.novoProduto(nome, 0, 0, estoque);
                break;

            case 3:
                const codAtual = readlinesynce.questionInt("Codigo para atualizar: ");
                menu.atualizarProduto(codAtual);
                break;

            case 4:
                const codExcluir = readlinesynce.questionInt("Codigo para excluir: ");
                menu.excluirProduto(codExcluir);
                break;

            default:
                console.log("\nPor favor, insira uma opcao válida.");

        }
    }
}
main();



