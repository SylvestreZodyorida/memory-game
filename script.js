const icons = [
    '🚀', '🎯', '⭐', '💎', '🎨', '🎵', '🎮', '🎭'
];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let totalMoves = 0;
let gameTime = 0;
let timerInterval = null;

function initGame() {
    cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedPairs = 0;
    totalMoves = 0;
    gameTime = 0;
    
    if (timerInterval) clearInterval(timerInterval);
    
    renderBoard();
    startTimer();
}

function renderBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = cards.map((icon, index) => `
        <div class="card" onclick="flipCard(${index})" data-icon="${icon}">
            <span class="card-back">?</span>
            <span class="card-front">${icon}</span>
        </div>
    `).join('');
    
    document.getElementById('moves').textContent = totalMoves;
}

function flipCard(index) {
    const card = document.querySelectorAll('.card')[index];
    
    if (card.classList.contains('flipped') || card.classList.contains('matched') || flippedCards.length >= 2) {
        return;
    }
    
    card.classList.add('flipped');
    flippedCards.push({ index, element: card });
    
    if (flippedCards.length === 2) {
        totalMoves++;
        document.getElementById('moves').textContent = totalMoves;
        
        setTimeout(() => {
            checkMatch();
        }, 1000);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.element.dataset.icon === card2.element.dataset.icon) {
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        matchedPairs++;
        
        if (matchedPairs === icons.length) {
            clearInterval(timerInterval);
            setTimeout(() => {
                alert(`🎉 Félicitations ! Vous avez gagné en ${totalMoves} tours et ${gameTime} secondes !`);
                resetGame();
            }, 500);
        }
    } else {
        card1.element.classList.remove('flipped');
        card2.element.classList.remove('flipped');
    }
    
    flippedCards = [];
}

function startTimer() {
    timerInterval = setInterval(() => {
        gameTime++;
        document.getElementById('timer').textContent = gameTime;
    }, 1000);
}

function resetGame() {
    if (timerInterval) clearInterval(timerInterval);
    initGame();
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initGame();
});
