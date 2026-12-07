
const pesquisa = document.getElementById("pesquisa");
const resultados = document.getElementById("resultados");

let selecionado = -1;
let encontrados = [];

// PESQUISAR
pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase().trim();

    resultados.innerHTML = "";
    selecionado = -1;

    if (texto === "") {
        encontrados = [];
        return;
    }

    encontrados = profissões.filter(item =>
        item.sigla.startsWith(texto) ||
        item.nome.toLowerCase().includes(texto)
    );

    encontrados.forEach(item => {

        const div = document.createElement("div");

        div.className = "item";
        div.textContent = item.nome;

        // SELECIONAR COM MOUSE
        div.addEventListener("mousedown", function(event) {
            event.preventDefault();
            escolher(item);
        });

        resultados.appendChild(div);

    });

});


// FUNÇÃO PARA ESCOLHER
function escolher(item) {

    pesquisa.value = item.nome;
    resultados.innerHTML = "";
    selecionado = -1;

    // vai para a página de resultados com a profissão no endereço
    irParaResultados(item.nome);

}


// FUNÇÃO PARA IR PARA A OUTRA PÁGINA
function irParaResultados(profissao) {
    window.location.href = "resultados.html?profissao=" + encodeURIComponent(profissao);
}


// SELECIONAR COM TECLADO
pesquisa.addEventListener("keydown", function(event) {

    const itens = resultados.querySelectorAll(".item");

    if (itens.length === 0) return;

    if (event.key === "ArrowDown") {

        event.preventDefault();

        selecionado++;

        if (selecionado >= itens.length) {
            selecionado = 0;
        }

    }

    else if (event.key === "ArrowUp") {

        event.preventDefault();

        selecionado--;

        if (selecionado < 0) {
            selecionado = itens.length - 1;
        }

    }

    else if (event.key === "Enter") {

        event.preventDefault();

        if (selecionado >= 0) {
            escolher(encontrados[selecionado]);
        }

    }

    else if (event.key === "Escape") {

        resultados.innerHTML = "";
        selecionado = -1;
        return;

    }

    // DESTACAR OPÇÃO
    itens.forEach((item, index) => {

        item.style.backgroundColor =
            index === selecionado ? "#ddd" : "white";

    });

    const pesquisa = document.getElementById("pesquisa");
const resultados = document.getElementById("resultados");

let selecionado = -1;
let encontrados = [];

// PESQUISAR
pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase().trim();

    resultados.innerHTML = "";
    selecionado = -1;

    if (texto === "") {
        encontrados = [];
        return;
    }

    encontrados = profissões.filter(item =>
        item.sigla.startsWith(texto) ||
        item.nome.toLowerCase().includes(texto)
    );

    encontrados.forEach(item => {

        const div = document.createElement("div");

        div.className = "item";
        div.textContent = item.nome;

        // SELECIONAR COM MOUSE
        div.addEventListener("mousedown", function(event) {
            event.preventDefault();
            escolher(item);
        });

        resultados.appendChild(div);

    });

});


// FUNÇÃO PARA ESCOLHER
function escolher(item) {

    pesquisa.value = item.nome;
    resultados.innerHTML = "";
    selecionado = -1;

    irParaResultados(item.nome);

}


// FUNÇÃO PARA IR PARA A OUTRA PÁGINA
function irParaResultados(profissao) {
    window.location.href = "resultados.html?profissao=" + encodeURIComponent(profissao);
}


// SELECIONAR COM TECLADO
pesquisa.addEventListener("keydown", function(event) {

    const itens = resultados.querySelectorAll(".item");

    if (itens.length === 0) return;

    if (event.key === "ArrowDown") {

        event.preventDefault();

        selecionado++;

        if (selecionado >= itens.length) {
            selecionado = 0;
        }

    }

    else if (event.key === "ArrowUp") {

        event.preventDefault();

        selecionado--;

        if (selecionado < 0) {
            selecionado = itens.length - 1;
        }

    }

    else if (event.key === "Enter") {

        event.preventDefault();

        if (selecionado >= 0) {
            escolher(encontrados[selecionado]);
        }

    }

    else if (event.key === "Escape") {

        resultados.innerHTML = "";
        selecionado = -1;
        return;

    }

    // DESTACAR OPÇÃO
    itens.forEach((item, index) => {

        item.style.backgroundColor =
            index === selecionado ? "#ddd" : "white";

    });

});

});