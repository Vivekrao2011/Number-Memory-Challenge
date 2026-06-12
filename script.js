// State variables
let level = 1;
let score = 0;
let currentNumber = "";
let displayDuration = 3000; // 3 seconds
let timer;

// DOM Elements
const levelDisplay = document.getElementById('level-display');
const scoreDisplay = document.getElementById('score-display');
const screens = document.querySelectorAll('.screen');
const btnStart = document.getElementById('btn-start');
const numberDisplay = document.getElementById('number-display');
const progressBar = document.getElementById('progress-bar');
const inputForm = document.getElementById('input-form');
const userInput = document.getElementById('user-input');
const btnNext = document.getElementById('btn-next');
const btnRestart = document.getElementById('btn-restart');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const correctNumberEl = document.getElementById('correct-number');
const userWrongNumberEl = document.getElementById('user-wrong-number');
const highestScoreEl = document.getElementById('highest-score');
const newHighScoreBadge = document.getElementById('new-high-score-badge');
const mainTitle = document.getElementById('main-title');

// Utilities
function showScreen(screenId) {
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function updateStats() {
    levelDisplay.textContent = level;
    scoreDisplay.textContent = score;
}

function generateNumber(length) {
    let result = '';
    // First digit shouldn't be 0 to avoid leading zero issues
    result += Math.floor(Math.random() * 9) + 1;
    for (let i = 1; i < length; i++) {
        result += Math.floor(Math.random() * 10);
    }
    return result;
}

// Game Flow
function startGame() {
    level = 1;
    score = 0;
    mainTitle.textContent = 'Number Memory';
    mainTitle.classList.remove('game-over-title');
    document.body.classList.remove('game-over-state');
    updateStats();
    startLevel();
}

function startLevel() {
    // Generate a number with length equal to current level
    currentNumber = generateNumber(level);
    
    numberDisplay.textContent = currentNumber;
    showScreen('screen-display');
    
    // Reset and start progress bar animation
    progressBar.style.transition = 'none';
    progressBar.style.transform = 'scaleX(1)';
    
    // Force reflow
    void progressBar.offsetWidth;
    
    progressBar.style.transition = `transform ${displayDuration}ms linear`;
    progressBar.style.transform = 'scaleX(0)';

    clearTimeout(timer);
    timer = setTimeout(() => {
        showInputScreen();
    }, displayDuration);
}

function showInputScreen() {
    showScreen('screen-input');
    userInput.value = '';
    userInput.focus();
}

function checkAnswer(e) {
    e.preventDefault();
    const answer = userInput.value.trim();
    
    if (answer === currentNumber) {
        // Correct
        score += level * 10;
        level++;
        updateStats();
        
        resultTitle.textContent = "Correct!";
        resultTitle.className = "correct-text";
        resultMessage.innerHTML = `You remembered <strong>${currentNumber}</strong>`;
        
        showScreen('screen-result');
        btnNext.focus();
    } else {
        // Wrong
        mainTitle.textContent = 'Game Over';
        mainTitle.classList.add('game-over-title');
        document.body.classList.add('game-over-state');
        userWrongNumberEl.textContent = answer || "nothing";
        correctNumberEl.textContent = currentNumber;
        
        // High Score Logic
        let highScore = localStorage.getItem('numberMemoryHighScore') || 0;
        highScore = parseInt(highScore, 10);
        
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('numberMemoryHighScore', highScore);
            newHighScoreBadge.style.display = 'inline-block';
        } else {
            newHighScoreBadge.style.display = 'none';
        }
        
        highestScoreEl.textContent = highScore;
        
        showScreen('screen-game-over');
        btnRestart.focus();
    }
}

// Event Listeners
btnStart.addEventListener('click', startGame);
inputForm.addEventListener('submit', checkAnswer);
btnNext.addEventListener('click', startLevel);
btnRestart.addEventListener('click', startGame);

// Prevent non-numeric characters (e, +, -, .)
userInput.addEventListener('keydown', (e) => {
    if (['e', 'E', '+', '-', '.'].includes(e.key)) {
        e.preventDefault();
    }
});
