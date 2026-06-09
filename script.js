/**
 * ÁGUA SUSTENTÁVEL - SCRIPT PRINCIPAL
 * Funcionalidades:
 * 1. Quiz interativo sobre sustentabilidade hídrica
 * 2. Botão de acessibilidade (fonte +/-, alto contraste)
 */

// ============================================
// 1. DADOS DO QUIZ (5 Perguntas sobre água)
// ============================================
const perguntas = [
    {
        texto: "Qual porcentagem da água doce mundial é utilizada pela agricultura?",
        opcoes: ["30%", "50%", "70%", "90%"],
        correta: 2 // índice 0 = 30%, 1 = 50%, 2 = 70%, 3 = 90%
    },
    {
        texto: "Qual sistema de irrigação é mais eficiente para economizar água?",
        opcoes: ["Irrigação por aspersão", "Irrigação por gotejamento", "Irrigação por inundação", "Irrigação por sulcos"],
        correta: 1
    },
    {
        texto: "O que NÃO devemos fazer para proteger os rios da poluição?",
        opcoes: ["Coletar lixo das margens", "Jogar esgoto sem tratamento", "Plantar árvores nas margens", "Tratar água antes de devolver ao rio"],
        correta: 1
    },
    {
        texto: "Qual destas ações ajuda a economizar água na agricultura?",
        opcoes: ["Deixar torneiras abertas", "Irrigar no horário mais quente do dia", "Utilizar cobertura do solo (palha)", "Lavar equipamentos com mangueira"],
        correta: 2
    },
    {
        texto: "A água captada da chuva pode ser utilizada para:",
        opcoes: ["Apenas beber", "Irrigação e limpeza", "Apenas cozinhar", "Nenhuma das opções"],
        correta: 1
    }
];

// Variável para armazenar as respostas do usuário
let respostasUsuario = [];

// ============================================
// 2. FUNÇÃO PARA RENDERIZAR O QUIZ NA PÁGINA
// ============================================
function renderizarQuiz() {
    const quizContainer = document.getElementById("quiz-container");
    if (!quizContainer) return;
    
    // Limpa o container e cria as perguntas
    quizContainer.innerHTML = "";
    
    for (let i = 0; i < perguntas.length; i++) {
        const pergunta = perguntas[i];
        
        // Cria o container da pergunta
        const perguntaDiv = document.createElement("div");
        perguntaDiv.className = "pergunta-item";
        perguntaDiv.setAttribute("data-pergunta-id", i);
        
        // Texto da pergunta
        const perguntaTexto = document.createElement("div");
        perguntaTexto.className = "pergunta-texto";
        perguntaTexto.innerHTML = `${i+1}. ${pergunta.texto}`;
        perguntaDiv.appendChild(perguntaTexto);
        
        // Opções de resposta
        for (let j = 0; j < pergunta.opcoes.length; j++) {
            const opcaoDiv = document.createElement("div");
            opcaoDiv.className = "opcao";
            
            const radioId = `pergunta_${i}_opcao_${j}`;
            
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `pergunta_${i}`;
            radio.value = j;
            radio.id = radioId;
            
            const label = document.createElement("label");
            label.htmlFor = radioId;
            label.textContent = pergunta.opcoes[j];
            
            opcaoDiv.appendChild(radio);
            opcaoDiv.appendChild(label);
            perguntaDiv.appendChild(opcaoDiv);
        }
        
        quizContainer.appendChild(perguntaDiv);
    }
    
    // Cria o botão de enviar respostas
    const botaoEnviar = document.createElement("button");
    botaoEnviar.textContent = "✅ Ver minhas respostas";
    botaoEnviar.className = "btn-resposta";
    botaoEnviar.onclick = corrigirQuiz;
    quizContainer.appendChild(botaoEnviar);
}

// ============================================
// 3. FUNÇÃO PARA CORRIGIR O QUIZ
// ============================================
function corrigirQuiz() {
    let acertos = 0;
    const resultadoContainer = document.getElementById("resultado-quiz");
    
    // Percorre todas as perguntas
    for (let i = 0; i < perguntas.length; i++) {
        const opcoes = document.getElementsByName(`pergunta_${i}`);
        let selecionado = null;
        
        // Verifica qual opção foi marcada
        for (let j = 0; j < opcoes.length; j++) {
            if (opcoes[j].checked) {
                selecionado = parseInt(opcoes[j].value);
                break;
            }
        }
        
        // Se respondeu e está correto
        if (selecionado !== null && selecionado === perguntas[i].correta) {
            acertos++;
        }
    }
    
    // Mensagem de resultado baseada na pontuação
    let mensagem = "";
    if (acertos === 5) {
        mensagem = "🌟 Perfeito! Você é um especialista em sustentabilidade hídrica! Continue assim! 🌟";
    } else if (acertos >= 3) {
        mensagem = `🌱 Bom trabalho! Você acertou ${acertos} de 5. Estude mais um pouco e será um defensor da água! 💧`;
    } else {
        mensagem = `💚 Você acertou ${acertos} de 5. Que tal revisar as soluções do site e tentar novamente? Aprender sobre água é o primeiro passo para preservar! 🌊`;
    }
    
    // Mostra o resultado
    resultadoContainer.innerHTML = `
        <strong>🎯 Sua pontuação: ${acertos} de 5</strong><br>
        ${mensagem}
    `;
    resultadoContainer.classList.add("mostrar");
    
    // Rola a página até o resultado
    resultadoContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ============================================
// 4. FUNÇÕES DE ACESSIBILIDADE
// ============================================

// Controle de tamanho da fonte
let tamanhoFonteAtual = 18; // valor padrão em px

function aumentarFonte() {
    if (tamanhoFonteAtual < 28) {
        tamanhoFonteAtual += 2;
        document.body.style.fontSize = tamanhoFonteAtual + "px";
    }
}

function diminuirFonte() {
    if (tamanhoFonteAtual > 12) {
        tamanhoFonteAtual -= 2;
        document.body.style.fontSize = tamanhoFonteAtual + "px";
    }
}

// Alto contraste
function alternarAltoContraste() {
    document.body.classList.toggle("alto-contraste");
    
    // Salva a preferência no localStorage para persistência
    if (document.body.classList.contains("alto-contraste")) {
        localStorage.setItem("altoContraste", "ativo");
    } else {
        localStorage.setItem("altoContraste", "inativo");
    }
}

// ============================================
// 5. CARREGAR PREFERÊNCIAS SALVAS
// ============================================
function carregarPreferencias() {
    // Verifica se o alto contraste estava ativo
    if (localStorage.getItem("altoContraste") === "ativo") {
        document.body.classList.add("alto-contraste");
    }
}

// ============================================
// 6. CONFIGURAR EVENTOS APÓS CARREGAR A PÁGINA
// ============================================
document.addEventListener("DOMContentLoaded", function() {
    // Renderiza o quiz
    renderizarQuiz();
    
    // Carrega preferências salvas
    carregarPreferencias();
    
    // Configura os botões de acessibilidade
    const btnAumentar = document.getElementById("btnAumentarFonte");
    const btnDiminuir = document.getElementById("btnDiminuirFonte");
    const btnContraste = document.getElementById("btnAltoContraste");
    
    if (btnAumentar) btnAumentar.addEventListener("click", aumentarFonte);
    if (btnDiminuir) btnDiminuir.addEventListener("click", diminuirFonte);
    if (btnContraste) btnContraste.addEventListener("click", alternarAltoContraste);
    
    // Ajusta o tamanho da fonte inicial baseado no padrão
    document.body.style.fontSize = tamanhoFonteAtual + "px";
});
