// Banco de dados de perguntas do Quiz
const perguntas = [
    {
        pergunta: "Qual prática permite cultivar grãos e criar gado na mesma área de forma sustentável?",
        opcoes: [
            "Monocultura intensiva", 
            "Integração Lavoura-Pecuária (ILP)", 
            "Desmatamento seletivo", 
            "Queimada controlada"
        ],
        correta: 1 // Índice da resposta certa
    },
    {
        pergunta: "O que a 'Agricultura de Precisão' utiliza para evitar o desperdício de água e insumos?",
        opcoes: [
            "Técnicas rudimentares manuais", 
            "Apenas adivinhação do tempo", 
            "Drones, sensores e GPS", 
            "Aumento do uso de defensivos"
        ],
        correta: 2
    },
    {
        pergunta: "Qual o principal benefício do Plantio Direto para o meio ambiente?",
        opcoes: [
            "Evita a erosão do solo e mantém a umidade", 
            "Deixa o solo exposto ao sol forte", 
            "Aumenta a necessidade de tratores pesados", 
            "Gasta mais água de irrigação"
        ],
        correta: 0
    }
];

let perguntaAtualIndex = 0;
let pontuacao = 0;

// Seletores de elementos do HTML
const perguntaTexto = document.getElementById("pergunta-texto");
const opcoesContainer = document.getElementById("opcoes-container");
const perguntaBox = document.getElementById("pergunta-box");
const resultadoBox = document.getElementById("resultado-box");
const feedbackQuiz = document.getElementById("feedback-quiz");

// Função para carregar a pergunta na tela
function carregaPergunta() {
    // Limpa opções anteriores
    opcoesContainer.innerHTML = "";
    
    let q = perguntas[perguntaAtualIndex];
    perguntaTexto.innerText = q.pergunta;
    
    // Cria os botões para cada opção
    q.opcoes.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.innerText = opcao;
        botao.classList.add("btn-opcao");
        botao.addEventListener("click", () => verificaResposta(index));
        opcoesContainer.appendChild(botao);
    });
}

// Função para verificar se a resposta está certa
function verificaResposta(indexSelecionado) {
    if (indexSelecionado === perguntas[perguntaAtualIndex].correta) {
        pontuacao++;
    }
    
    // Avança para a próxima pergunta ou mostra resultado
    perguntaAtualIndex++;
    if (perguntaAtualIndex < perguntas.length) {
        carregaPergunta();
    } else {
        mostraResultado();
    }
}

// Mostra a pontuação final
function mostraResultado() {
    perguntaBox.classList.add("oculto");
    resultadoBox.classList.remove("oculto");
    feedbackQuiz.innerText = `Você acertou ${pontuacao} de ${perguntas.length} perguntas sobre o agro sustentável!`;
}

// Reseta o quiz do início
function reiniciarQuiz() {
    perguntaAtualIndex = 0;
    pontuacao = 0;
    resultadoBox.classList.add("oculto");
    perguntaBox.classList.remove("oculto");
    carregaPergunta();
}

// Inicializa o quiz assim que a página carrega
window.onload = carregaPergunta;