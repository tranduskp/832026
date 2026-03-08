// Mini-game: Catch the cherry blossoms for Hà Chi 8/3
const ITEMS = ['🌸', '🌷', '💐', '✨'];
const GAME_DURATION = 30;
const SPAWN_INTERVAL = 800;
const BASKET_WIDTH = 60;

const gameBoard = document.getElementById('gameBoard');
const basket = document.getElementById('basket');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const endMessage = document.getElementById('endMessage');
const finalScoreEl = document.getElementById('finalScore');

let score = 0;
let timer = GAME_DURATION;
let timerInterval = null;
let spawnInterval = null;
let isPlaying = false;

// Basket movement
let basketX = 50;

gameBoard.addEventListener('mousemove', (e) => {
    if (!isPlaying) return;
    const rect = gameBoard.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    basketX = Math.max(5, Math.min(95, x));
    basket.style.left = `${basketX}%`;
});

// Touch support
gameBoard.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!isPlaying) return;
    const touch = e.touches[0];
    const rect = gameBoard.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    basketX = Math.max(5, Math.min(95, x));
    basket.style.left = `${basketX}%`;
}, { passive: false });

function createFallingItem() {
    const item = document.createElement('div');
    item.className = 'falling-item';
    item.textContent = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    item.style.left = `${Math.random() * 85 + 5}%`;
    item.style.top = '-40px';
    item.style.transition = 'none';
    gameBoard.appendChild(item);

    requestAnimationFrame(() => {
        const fallDuration = 2500 + Math.random() * 1500;
        item.style.transition = `top ${fallDuration}ms linear`;
        item.style.top = '280px';
    });

    const checkCollision = setInterval(() => {
        if (!isPlaying) {
            clearInterval(checkCollision);
            return;
        }
        const itemRect = item.getBoundingClientRect();
        const basketRect = basket.getBoundingClientRect();

        const overlap = itemRect.left < basketRect.right - 20 &&
            itemRect.right > basketRect.left + 20 &&
            itemRect.bottom > basketRect.top;

        if (overlap) {
            clearInterval(checkCollision);
            item.classList.add('catch');
            score++;
            scoreEl.textContent = score;
            basket.classList.add('animate');
            setTimeout(() => basket.classList.remove('animate'), 300);
            setTimeout(() => item.remove(), 400);
        } else if (parseFloat(item.style.top) >= 270) {
            clearInterval(checkCollision);
            setTimeout(() => item.remove(), 100);
        }
    }, 50);
}

function updateTimer() {
    timer--;
    timerEl.textContent = timer;
    if (timer <= 0) {
        endGame();
    }
}

function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    document.querySelectorAll('.falling-item').forEach(el => el.remove());

    finalScoreEl.textContent = score;
    endMessage.classList.remove('hidden');
    startBtn.disabled = true;
    resetBtn.disabled = false;
}

function resetGame() {
    score = 0;
    timer = GAME_DURATION;
    scoreEl.textContent = score;
    timerEl.textContent = timer;
    endMessage.classList.add('hidden');
    startBtn.disabled = false;
    resetBtn.disabled = true;
}

function startGame() {
    if (isPlaying) return;
    resetGame();
    isPlaying = true;

    timerInterval = setInterval(updateTimer, 1000);
    spawnInterval = setInterval(createFallingItem, SPAWN_INTERVAL);
}

startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', startGame);
