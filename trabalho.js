const remedios = ["Dorflex", "Allegra", "Nimesulida", "Neosoro", "Cimegripe", "Rosuvastatina"];

const estoque = [
    [7, 8, 12, 9, 15],
    [8, 7, 11, 14, 6],
    [2, 9, 7, 15, 20],
    [4, 12, 15, 9, 10],
    [8, 8, 7, 11, 14],
    [12, 10, 4, 6, 9]
];

function calcularTotal(indiceRemedio) {
    let total = 0;

    for (let i = 0; i < estoque[indiceRemedio].length; i++) {
        total += estoque[indiceRemedio][i];
    }

    return total;
}

function buscarRemedio(nome) {

    for (let i = 0; i < remedios.length; i++) {

        if (remedios[i].toUpperCase() == nome.toUpperCase()) {
            return i;
        }

    }

    return -1;
}

let resposta = "S";

const menuPrincipal = `
Sistema de Controle de Estoque

1: Consultar estoque geral
2: Consultar remédio
0: Encerrar programa

Digite uma opção: `;

for (; resposta == "S";) {

    let opcao = parseInt(prompt(menuPrincipal));

    while (opcao < 0 || opcao > 2) {
        console.log("Valor inválido. Tente novamente.");
        console.log();

        opcao = parseInt(prompt(menuPrincipal));
    }

    switch (opcao) {

        case 1:

            console.log();
            console.log("Estoque geral:");
            console.log();

            for (let i = 0; i < remedios.length; i++) {

                let total = calcularTotal(i);

                console.log(`${remedios[i]}: ${total} unidades disponíveis.`);
            }

            break;

        case 2:

            let nome = prompt("Digite o nome do remédio: ");

            let indice = buscarRemedio(nome);

            while (indice == -1) {

                let opcaoBusca = prompt(`
Remédio não encontrado.

1: Buscar novamente
0: Voltar ao menu

Digite uma opção: `);

                while (opcaoBusca != "0" && opcaoBusca != "1") {
                    console.log("Opção inválida.");
                    console.log();

                    opcaoBusca = prompt(`
Remédio não encontrado.

1: Buscar novamente
0: Voltar ao menu

Digite uma opção: `);
                }

                if (opcaoBusca == "0") {
                    break;
                }

                nome = prompt("Digite o nome do remédio: ");
                indice = buscarRemedio(nome);
            }

            if (indice == -1) {
                break;
            }

            let total = calcularTotal(indice);

            console.log();
            console.log(`Remédio: ${remedios[indice]}`);
            console.log(`Estoque total: ${total}`);
            console.log();

            for (let i = 0; i < estoque[indice].length; i++) {
                console.log(`Lote ${i + 1}: ${estoque[indice][i]} unidades`);
            }

            break;

        case 0:

            resposta = "N";
            continue;
    }

    console.log();

    resposta = prompt("Deseja realizar outra consulta? S/N: ").toUpperCase();

    while (resposta != "S" && resposta != "N") {
        console.log("Opção inválida.");
        console.log();

        resposta = prompt("Deseja realizar outra consulta? S/N: ").toUpperCase();
    }
}

console.log();
console.log("Programa encerrado.");