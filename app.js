// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('question-progress');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');

const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');

// Game Variables
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
const QUESTIONS_PER_GAME = 10;
let hasAnswered = false;

// Utility: Shuffle Array
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Navigation
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

// Initialization
function initGame() {
    // Select random 10 questions
    currentQuestions = shuffleArray(allQuestions).slice(0, QUESTIONS_PER_GAME);
    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;
    
    updateScore();
    loadQuestion();
    showScreen('quiz');
}

function updateScore() {
    scoreDisplay.textContent = `Bodovi: ${score}`;
}

function loadQuestion() {
    hasAnswered = false;
    nextBtn.classList.add('hidden');
    
    const question = currentQuestions[currentQuestionIndex];
    
    // Update Progress
    const progressNum = currentQuestionIndex + 1;
    progressText.textContent = `Pitanje ${progressNum}/${QUESTIONS_PER_GAME}`;
    progressBar.style.width = `${(progressNum / QUESTIONS_PER_GAME) * 100}%`;
    
    // Set text
    questionText.textContent = question.q;
    
    // Render options
    optionsContainer.innerHTML = '';
    
    const optionsMap = [
        { key: 'a', text: question.o.a },
        { key: 'b', text: question.o.b },
        { key: 'c', text: question.o.c },
        { key: 'd', text: question.o.d }
    ];

    optionsMap.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'option';
        btn.innerHTML = `<div class="opt-letter">${opt.key.toUpperCase()}</div> <span>${opt.text}</span>`;
        
        btn.addEventListener('click', () => selectOption(btn, opt.key, question.a));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedBtn, selectedKey, correctKey) {
    if (hasAnswered) return;
    hasAnswered = true;
    
    const allOptions = Array.from(optionsContainer.children);
    
    // Disable all options
    allOptions.forEach(opt => opt.classList.add('disabled'));
    
    // Check answer
    if (selectedKey === correctKey) {
        selectedBtn.classList.add('correct');
        score++;
        updateScore();
    } else {
        selectedBtn.classList.add('wrong');
        // highlight correct answer
        const correctIndex = ['a','b','c','d'].indexOf(correctKey);
        if(allOptions[correctIndex]) {
            allOptions[correctIndex].classList.add('correct');
        }
    }
    
    // Show next button
    if (currentQuestionIndex === QUESTIONS_PER_GAME - 1) {
        nextBtn.innerHTML = `Završi <span class="arrow">→</span>`;
    } else {
        nextBtn.innerHTML = `Sledeće pitanje <span class="arrow">→</span>`;
    }
    nextBtn.classList.remove('hidden');
}

function handleNext() {
    if (currentQuestionIndex < QUESTIONS_PER_GAME - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    finalScoreEl.textContent = `${score}/${QUESTIONS_PER_GAME}`;
    
    let msg = "";
    if (score === 10) msg = "Savršeno! Budući Elektrotehničar!";
    else if (score >= 8) msg = "Odličan rezultat! Vrlo dobro znanje.";
    else if (score >= 5) msg = "Nije loše, ali možeš ti to i bolje!";
    else msg = "Glavu gore, odigraj ponovo i nauči nešto novo!";
    
    resultMessageEl.textContent = msg;
    
    showScreen('result');
}

// Event Listeners
startBtn.addEventListener('click', initGame);
nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', () => {
    showScreen('start');
});
