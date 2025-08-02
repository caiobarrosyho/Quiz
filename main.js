
///funcoes da pergunta 3
function vperg1(botaoClicado, opcaoSelecionada) {
    var respCerta = document.getElementById('c1');
    var resposta = document.getElementById('resp1');

    // Reseta cores antes de avaliar
    document.querySelectorAll("#pergunta1 button").forEach(btn => {
        btn.style.backgroundColor = "";
    });

    if (opcaoSelecionada === 'c1') {
        respCerta.style.backgroundColor = "green";
        resposta.innerHTML = "🎉 Parabéns, você acertou! ✅";
    } else {
        respCerta.style.backgroundColor = "green"; // marca correta
        botaoClicado.style.backgroundColor = "red"; // marca errada
        resposta.innerHTML = "❌ Ops, você errou";
    }
}


///funcoes da pergunta 2
function vperg2(botaoClicado, opcaoSelecionada) {
    var respCerta = document.getElementById('b2');
    var resposta = document.getElementById('resp2');

    // Reseta cores
    document.querySelectorAll("#pergunta2 button").forEach(btn => {
        btn.style.backgroundColor = "";
    });

    if (opcaoSelecionada === 'b2') {
        respCerta.style.backgroundColor = "green";
        resposta.innerHTML = "🎉 Parabéns, você acertou!";
    } else {
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        resposta.innerHTML = "❌ Ops, você errou. A resposta certa é 'color'.";
    }
} ///funcoes da pergunta 3
function vperg3(botaoClicado, opcaoSelecionada) {
    var respCerta = document.getElementById('c3');
    var resposta = document.getElementById('resp3');

    // Reseta cores
    document.querySelectorAll("#pergunta3 button").forEach(btn => {
        btn.style.backgroundColor = "";
    });

    if (opcaoSelecionada === 'c3') {
        respCerta.style.backgroundColor = "green";
        resposta.innerHTML = "🎉 Parabéns, você acertou!";
    } else {
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        resposta.innerHTML = "❌ Ops, você errou. A resposta certa é '&lt;a&gt;'.";
    }
}

/// definição da função
function resetar(idPergunta) {
    const container = document.getElementById(idPergunta);

    // Limpa texto da resposta
    const resposta = container.querySelector(".resposta");
    if (resposta) resposta.innerHTML = "";

    // Reseta estilo dos botões (cor de fundo)
    const botoes = container.querySelectorAll("button");
    botoes.forEach(botao => {
        botao.style.backgroundColor = "";
        botao.disabled = false;
    });
}

