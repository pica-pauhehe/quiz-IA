const questions = [
    {
        question: "O que significa a sigla 'IA' na tecnologia?",
        answers: [
            { text: "Interface Avançada", correct: false },
            { text: "Inteligência Artificial", correct: true },
            { text: "Internet Automática", correct: false },
            { text: "Informação Algorítmica", correct: false }
        ]
    },
    {
        question: "Qual técnica de IA permite que sistemas aprendam com dados sem serem explicitamente programados?",
        answers: [
            { text: "Machine Learning (Aprendizado de Máquina)", correct: true },
            { text: "HTML5 Rendering", correct: false },
            { text: "Processamento Estático", correct: false },
            { text: "Compilação de Dados", correct: false }
        ]
    },
    {
        question: "O que é o Teste de Turing?",
        answers: [
            { text: "Um teste de velocidade para supercomputadores", correct: false },
            { text: "Um teste de segurança contra vírus", correct: false },
            { text: "Um teste para avaliar se uma máquina pode exibir comportamento inteligente equivalente ao humano", correct: true },
            { text: "Um benchmark de placas de vídeo", correct: false }
        ]
    },
    {
        question: "Qual das alternativas é um exemplo de IA generativa?",
        answers: [
            { text: "Uma planilha do Excel", correct: false },
            { text: "O ChatGPT", correct: true },
            { text: "Um leitor de PDF", correct: false },
            { text: "Um teclado mecânico", correct: false }
        ]
    }
];

const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const questionNumber = document.getElementById('question-number');
const progressBar = document.getElementById('progress');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const finalScore = document.getElementById('final-score');
const totalQuestions = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizScreen.classList.remove('hide');
    resultScreen.classList.add('hide');
    nextButton.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    
    questionText.innerText = currentQuestion.question;
    questionNumber.innerText = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
    
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    nextButton.classList.remove('hide');
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    progressBar.style.width = '100%';
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    finalScore.innerText = score;
    totalQuestions.innerText = questions.length;
}

restartButton.addEventListener('click', startQuiz);

startQuiz();