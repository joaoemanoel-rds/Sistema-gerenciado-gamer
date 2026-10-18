const prompt = require ('prompt-sync')();

let time = [];
let continuar = true;

function menu() {
    console.log("======================================");
    console.log("--------- SISTEMA DE GAMERS ----------");
    console.log("1 - Cadastrar");
    console.log("2 - Deletar");
    console.log("3 - Mostrar Equipe");
    console.log("4 - Média da Equipe");
    console.log("5 - Atualizar Pontuação");
    console.log("6 - Sair")
}

function mostraEquipe() {
   if(time.length === 0) {
        return;
   }

   for(let i = 0; i < time.length; i++) {
    let jogador = time[i];
    console.log((i + 1) + ". " + jogador.nome + " | Função: " + jogador.funcao + " | Pontuação: " + jogador.pontuacao);
   }
}

function cadastrarJogador() {
     let nomeJogador = prompt("Digite o nome do jogador: ");
     let funcaoJogador = prompt("Digite a função no time: ");
     let pontuacaoJogador = Number(prompt("Digite a pontuação do jogador: "));

    if (isNaN(pontuacaoJogador)) {
        console.log("Pontuação inválida");
        return;
    } else {
        let recruta = {
            nome: nomeJogador,
            funcao: funcaoJogador,
            pontuacao: pontuacaoJogador,
        }


        time.push(recruta);
        console.log("Jogador " + nomeJogador + " cadastrado com sucesso");
    }

}


function deletarJogador() {
 if (time.length === 0) {
        return;
    }

    let nomeDeletado = prompt("Digite o nome a ser deletado: ");
    let indexDeletado = -1;

    for (let i = 0; i < time.length; i++) { 
        if (time[i].nome === nomeDeletado) {
            indexDeletado = i;
            break;
        }
    }


    if (indexDeletado === -1) {
            console.log("Jogador não encontrado.");
            return;
    }

    time.splice(indexDeletado, 1);
        console.log("Jogador deletado com sucesso");
        console.log ("-----------------------");

}

function calculoDaMedia() {
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return;
    }

    let totalPontos = 0;

    for (let i = 0; i < time.length; i++) {
        totalPontos = totalPontos + time[i].pontuacao;
    }

    let mediaPontos = totalPontos / time.length;

    console.log("o time possui média de: ", mediaPontos);
}


function atualizarPontos() {
    let encontrou = false;
    let atualizarJogador = prompt("Atualizar pontuação de: ")

    for (let i = 0; i < time.length; i++) {
        let jogadorAtual = time[i];
        if (jogadorAtual.nome === atualizarJogador) {
            encontrou = true;
            let pontosGanhos = Number(prompt("Pontos adquiridos: "));

            jogadorAtual.pontuacao = (jogadorAtual.pontuacao + pontosGanhos);

            console.log("Nova pontuação: ", jogadorAtual.pontuacao);
            return;
        } 

        if (encontrou === false) {
        console.log("Jogador " + atualizarJogador + " não faz parte do grupo");
        }  
    }
}


while(continuar === true) {
    menu();
    let opcao = prompt("Digita sua opção: ")

    if (opcao === "1") {
          cadastrarJogador();
    } else if (opcao === "2") {
        deletarJogador();
    } else if (opcao === "3") {
       mostraEquipe();
    } else if (opcao === "4") {
       calculoDaMedia();
    } else if (opcao === "5") {
        atualizarPontos();
    }  else if (opcao === "6") {
        continuar = false;
    }
     else {
        console.log("Opção inválida");
    }

 
}