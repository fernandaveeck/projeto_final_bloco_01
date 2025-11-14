import readlinesynce = require('readline-sync');

export function main() {

    let opcao: number;
    console.log("\n****************************************");
    console.log("               NEW AROMAS                ");
    console.log("****************************************");
    console.log("           - NOSSO CATÁLOGO -            ");
    console.log("                                         ");
    console.log("-> VELAS AROMATIZANTES (R$ 19,90)        ");
    console.log("                                         ");
    console.log("  - Frutas Vermelhas (5 em estoque)      ");
    console.log("  - Baunilha (5 em estoque)              ");
    console.log("  - Maçã com Canela (5 em estoque)       ");
    console.log("\n****************************************");

    while (true) {
        console.log("\n****************************************");
        console.log("               NEW AROMAS                ");
        console.log("****************************************");
        console.log("         ESCOLHA SEU PRÓXIMO PASSO!      ");
        console.log("\n1 - Ver catálogo novamente             ");
        console.log("2 - Adicionar Novo Produto               ");
        console.log("3 - Atualizar Produto                    ");
        console.log("4 - Excluir Produto                      ");
        console.log("5 - Listar todos os Produtos             ");
        console.log("6 - Sair                                 ");
        console.log("\n****************************************");
        opcao = readlinesynce.questionInt("\nDigite a opcao desejada: ")

        if (opcao == 6) {
            console.log("Sistema Encerrado.");
            console.log("\n===================================================");
            console.log("\nProjeto Desenvolvido por: Fernanda Silveira Veeck");
            console.log("fernandaveeck@gmail.com");
            console.log("https://github.com/fernandaveeck");
            console.log("\n====================================================");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("Ver catálogo novamente");


                break;

            case 2:
                console.log("Adicionar Novo Produto");

                break;

            case 3:
                console.log("Atualizar Produto");

                break;

            case 4:
                console.log("Excluir Produto");

                break;

            case 5:
                console.log("Listar todo os Produtos");
                break;

            default:
                console.log("\nPor favor, insira uma opcao válida.");

        }
    }
}
main();



