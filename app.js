// Lista para guardar números já sorteados
let listaDeNumerosSorteados = [];
let tentativas = 1;

// Gera o número secreto
let numeroSecreto = gerarNumeroAleatorio();

// Função chamada ao clicar no botão
function verificarChute() {
    let chute = Number(document.querySelector("input").value);

    if (chute === numeroSecreto) {
        exibirTextoNaTela('h1', 'Parabéns! Você acertou 🎉');

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;

        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

// Função para exibir texto na tela
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

// Textos iniciais
exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

// Função que gera número aleatório sem repetir
function gerarNumeroAleatorio() {
    let numeroEscolhido = Math.floor(Math.random() * 10) + 1;

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

// Limpa o campo de input
function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}
