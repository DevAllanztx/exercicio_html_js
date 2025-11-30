const nome = document.getElementById('nome-beneficiario');

const form = document.getElementById('form-estoque');

const estoqueA = document.getElementById('estoque-A');
const estoqueB = document.getElementById('estoque-B');

function somarEstoque(a, b) {
    return a + b;
}

// B deve ser maior que A
function MaiorQue(a, b) {
    return a > b;
}

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const valorA = Number(estoqueA.value);
    const valorB = Number(estoqueB.value);

    const mensagemErro = document.querySelector('.error-message');
    const mensagemMaior = document.querySelector('.sucess-BA');
    const mensagemSucesso = document.querySelector('.success-message');

    // LIMPAR mensagens anteriores
    mensagemErro.style.display = 'none';
    mensagemMaior.style.display = 'none';
    mensagemSucesso.style.display = 'none';

    // ❌ Se B for menor que A → erro
    if (valorB < valorA) {
        mensagemErro.textContent = 'Erro: O valor de B não pode ser menor que A.';
        mensagemErro.style.display = 'block';
        return;
    }

    // ✔️ Se passou, mostrar mensagem de que B é maior
    const msgBA = `O valor de B: <b>${valorB}</b> é maior que o valor de A: <b>${valorA}</b>. Concluído!`;
    mensagemMaior.innerHTML = msgBA;
    mensagemMaior.style.display = 'block';

    // Somar os estoques
    const resultado = somarEstoque(valorA, valorB);

    // ✔️ Mensagem final
    const msgFinal = `O beneficiário <b>${nome.value}</b> está com valor total de estoque: <b>${resultado}</b>`;
    mensagemSucesso.innerHTML = msgFinal;
    mensagemSucesso.style.display = 'block';

    alert(mensagemSucesso.innerText);
});
