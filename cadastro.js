const select = document.getElementById("profissao");
const formulario = document.getElementById("formulario");

// 1) Encher a lista de profissões
profissões.forEach(item => {
    const opcao = document.createElement("option");
    opcao.value = item.nome;
    opcao.textContent = item.nome;
    select.appendChild(opcao);
});

// 2) Quando clicar em Cadastrar
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const pessoa = {
        nome: document.getElementById("nome").value.trim(),
        profissao: document.getElementById("profissao").value,
        descricao: document.getElementById("descricao").value.trim(),
        estrelas: 0
    };

    // 3) Pegar a lista que já existe (ou começar vazia)
    const lista = JSON.parse(localStorage.getItem("pessoas")) || [];

    // 4) Adicionar a nova pessoa e salvar de volta
    lista.push(pessoa);
    localStorage.setItem("pessoas", JSON.stringify(lista));

    alert("Cadastrado com sucesso!");
    formulario.reset();

});