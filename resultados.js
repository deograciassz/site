// 1) Ler a profissão que veio no endereço
const params = new URLSearchParams(window.location.search);
const profissao = params.get("profissao");

// 2) Pegar os elementos da página
const titulo = document.getElementById("titulo");
const lista = document.getElementById("lista");

titulo.textContent = "Profissionais: " + profissao;

// 3) Ler as pessoas cadastradas
const pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

// 4) Filtrar só a profissão escolhida
const filtradas = pessoas.filter(p => p.profissao === profissao);

// 5) Função das estrelas (de 0 a 5)
function desenharEstrelas(n) {
    return "★".repeat(n) + "☆".repeat(5 - n);
}

// 6) Mostrar na tela
if (filtradas.length === 0) {
    lista.textContent = "Ninguém cadastrado nessa profissão ainda.";
}

filtradas.forEach(p => {

    const card = document.createElement("div");
    card.className = "card";

    const nome = document.createElement("h3");
    nome.textContent = p.nome;

    const estrelas = document.createElement("div");
    estrelas.className = "estrelas";
    estrelas.textContent = desenharEstrelas(p.estrelas);

    const descricao = document.createElement("p");
    descricao.textContent = p.descricao;

    card.appendChild(nome);
    card.appendChild(estrelas);
    card.appendChild(descricao);

    lista.appendChild(card);


// 1) Ler a profissão que veio no endereço
const params = new URLSearchParams(window.location.search);
const profissao = params.get("profissao");

// 2) Pegar os elementos da página
const titulo = document.getElementById("titulo");
const lista = document.getElementById("lista");

titulo.textContent = "Profissionais: " + profissao;

// 3) Função principal que desenha os cards na tela
function mostrarProfissionais() {
    // Limpa a tela antes de desenhar (útil quando atualiza a nota)
    lista.innerHTML = "";

    // Lê as pessoas salvas no navegador
    const pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

    // Filtra só a profissão escolhida
    const filtradas = pessoas.filter(p => p.profissao === profissao);

    if (filtradas.length === 0) {
        lista.textContent = "Ninguém cadastrado nessa profissão ainda.";
        return;
    }

    // Cria o card de cada profissional
    filtradas.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";

        const nome = document.createElement("h3");
        nome.textContent = p.nome;

        // Cria a caixa onde vão ficar as 5 estrelas
        const caixaEstrelas = document.createElement("div");
        caixaEstrelas.className = "estrelas";

        // Cria 5 estrelas uma por uma (1, 2, 3, 4, 5)
        for (let nota = 1; nota <= 5; nota++) {
            const estrela = document.createElement("span");
            
            // Se a nota salva for maior ou igual à estrela atual, pinta de cheia (★)
            estrela.textContent = nota <= p.estrelas ? "★" : "☆";
            
            // Quando clicar nesta estrela, salva a nova nota
            estrela.addEventListener("click", function() {
                avaliar(p.nome, nota);
            });

            caixaEstrelas.appendChild(estrela);
        }

        const descricao = document.createElement("p");
        descricao.textContent = p.descricao;

        card.appendChild(nome);
        card.appendChild(caixaEstrelas);
        card.appendChild(descricao);

        lista.appendChild(card);
    });
}

// 4) Função que salva a avaliação quando clica na estrela
function avaliar(nomeProfissional, novaNota) {
    const pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

    // Procura o profissional pelo nome
    const profissional = pessoas.find(p => p.nome === nomeProfissional);

    if (profissional) {
        profissional.estrelas = novaNota; // Atualiza a nota
        localStorage.setItem("pessoas", JSON.stringify(pessoas)); // Salva no navegador
        mostrarProfissionais(); // Atualiza as estrelas na tela na hora
    }
}

// Inicia mostrando tudo na tela
mostrarProfissionais();

});

