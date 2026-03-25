function calcular() {
    // Pegando os valores
    const preco = parseFloat(document.getElementById("preco").value) || 0;
    const desconto = parseFloat(document.getElementById("desconto").value) || 0;
    const taxaPercentual = parseFloat(document.getElementById("taxa").value) || 0;
    // Cálculo do valor após desconto
    const precoComDesconto = preco - desconto;
    const valorTaxa = (precoComDesconto * taxaPercentual) / 100;
    let lucro = precoComDesconto - valorTaxa;
    // Arredondar SEMPRE pra cima
    lucro = Math.ceil(lucro);
    document.getElementById("out-taxa").innerText = `R$ ${valorTaxa.toFixed(2)}`;
    const lucroEl = document.getElementById("out-lucro");
    lucroEl.innerText = `R$ ${lucro.toFixed(2)}`;
    // Regra visual
    if (lucro < 50) {
        lucroEl.style.color = "red";
    } else {
        lucroEl.style.color = "green";
    }
    // Resultado
    document.getElementById("resultado").classList.remove("hidden");
}