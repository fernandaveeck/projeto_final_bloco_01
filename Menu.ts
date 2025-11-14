import readlinesynce = require('readline-sync');

let opcao: number;
console.log("\n***********************************************************************************");
console.log("                                                                 ");
console.log("                                  NEW AROMAS                            ");
console.log("                                                                 ");
console.log("***********************************************************************************");
console.log("                              - NOSSO CATÁLOGO -                      ");
console.log("                                                                 ");
console.log("-> VELAS AROMATIZANTES (R$ 19,90)       -> SABONETES NATURAIS (R$ 12,00)     ");
console.log("  - Frutas Vermelhas (5 em estoque)     - Cítrico (5 em estoque)          ");
console.log("  - Baunilha (5 em estoque)             - Floral (5 em estoque)            ");
console.log("  - Maçã com Canela (5 em estoque)      - Neutro (5 em estoque)            ");
console.log("\n-> INCENSOS (R$ 9,90)                  -> AROMATIZADORES DE AMBIENTE (R$ 14,90)");
console.log("  - Lavanda (5 em estoque)              - Rosas (5 em estoque)             ");
console.log("  - Eucalipto (5 em estoque)            - Hortelã (5 em estoque)           ");
console.log("  - Alecrim (5 em estoque)              - Cereja (5 em estoque)            ");
console.log("\n***********************************************************************************");

while (true) {
    console.log("\n***********************************************************************************");
    console.log("                                                                 ");
    console.log("                                  NEW AROMAS                            ");
    console.log("\n***********************************************************************************");
    console.log("                            ESCOLHA SEU PRÓXIMO PASSO!                    ");
    console.log("\n1 - Ver catálogo novamente\t\t5 - Remover Item do Carrinho    ");
    console.log("2 - Adicionar Novo Produto\t\t6 - Limpar Carrinho        ");
    console.log("3 - Adicionar Produto ao Carrinho\t7 - Finalizar Compra                                     ");
    console.log("4 - Ver Carrinho\t\t\t8 - Sair                                       ");
    console.log("\n***********************************************************************************");

    opcao = readlinesynce.questionInt("\nDigite a opcao desejada: ")

    if (opcao == 8) {
        console.log("Sistema Encerrado.");
        console.log("\n==================================================================================");
        console.log("\nProjeto Desenvolvido por: Fernanda Silveira Veeck");
        console.log("fernandaveeck@gmail.com");
        console.log("https://github.com/fernandaveeck");
        console.log("\n==================================================================================");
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
            console.log("Adicionar Produto ao Carrinho");

            break;

        case 4:
            console.log("Ver Carrinho");

            break;

        case 5:
            console.log("Remover Item do Carrinho");

            break;

        case 6:
            console.log("Limpar Carrinho");

            break;

        case 7:
            console.log("Finalizar Compra");
            break;

        default:
            console.log("Por favor, insira uma opcao válida.");

    }   
    
}



