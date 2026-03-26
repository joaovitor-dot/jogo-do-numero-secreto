let numeroSorteado = [];
let numeroMaximo = 10;
let numeroSecretoo = gerarNumeroAleatorio()
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
   let campo = document.querySelector(tag);
   campo.innerHTML = texto; 
   responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2} );
}

exibirMensgemInicial();

function exibirMensgemInicial(){
exibirTextoNaTela('h1', 'bem vindo ao jogo do numero secreto');
exibirTextoNaTela('p', `escolha um numero entre 1 e ${numeroMaximo}`);
}

function verificarChute() {
    let chute = document.querySelector('input').value;

    if(chute == numeroSecretoo){
        exibirTextoNaTela('h1', 'você acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let numeroDeTentativas = `parabéns você acertou com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p',  numeroDeTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute > numeroSecretoo){
            exibirTextoNaTela('p', `o numero e menor do ${chute}`);
        } else{
            exibirTextoNaTela('p', `o numero e maior do que ${chute}`);
        }
        tentativas++;
        limparCampo()
    } 
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let quantidadeDeElementosNaLista = numeroSorteado.length;

    if(numeroEscolhido == numeroMaximo){
        numeroSorteado = [];
    }

    if(numeroSorteado.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        numeroSorteado.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciar() {
    numeroSecretoo = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensgemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
