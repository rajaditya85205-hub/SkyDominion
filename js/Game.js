// ============================================
// MAIN GAME ENGINE
// Core game loop and state management
// ============================================

let gameWidth = 0;
let gameHeight = 0;
let canvas = null;
let ctx = null;
let lastTime = 0;

const gameState = {
    score: 0,
    coins: 0,
    kills: 0,
    timeAlive: 0,
    isPaused: false,
    isGameOver: false,
    gameStarted: false
};

/**
 * Initialize the game
 */
function initGame() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    // Set canvas size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize player
    player = new Player(gameWidth / 2, gameHeight - 80);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.code === 'Space') {
            e.preventDefault();
            if (gameState.isGameOver) {
                resetGame();
            } else {
                gameState.isPaused = !gameState.isPaused;
                hud.isPaused = gameState.isPaused;
            }
        }
        if (e.key.toLowerCase() === 'r' && gameState.isGameOver) {
            resetGame();
        }
        if (e.key.toLowerCase() === 'q' && gameState.isGameOver) {
            location.reload();
        }
    });

    gameState.gameStarted = true;
    lastTime = Date.now();
    gameLoop();
}

/**
 * Resize canvas to fit window
 */
function resizeCanvas() {
    gameWidth = window.innerWidth;
    gameHeight = window.innerHeight;
    canvas.width = gameWidth;
    canvas.height = gameHeight;
}

/**
 * Main game loop
 */
function gameLoop() {
    const currentTime = Date.now();
    let deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    // Cap deltaTime to prevent large jumps
    if (deltaTime > 0.05) deltaTime = 0.05;

    update(deltaTime);
    draw();

    requestAnimationFrame(gameLoop);
}

/**
 * Update game logic
 */
function update(deltaTime) {
    if (gameState.isGameOver) return;
    if (gameState.isPaused) return;

    gameState.timeAlive += deltaTime;

    // Update background
    background.update(deltaTime);

    // Update player
    if (player && player.alive) {
        player.update(deltaTime);
    } else {
        gameState.isGameOver = true;
    }

    // Update enemies
    enemies.update(deltaTime);

    // Update bullets
    bullets.update(deltaTime);

    // Update particles
    particles.update(deltaTime);

    // Update collision detection
    collision.update();

    // Update HUD
    hud.update(deltaTime);
}

/**
 * Render everything to screen
 */
function draw() {
    // Clear canvas with background
    background.draw(ctx);

    if (gameState.isGameOver) {
        hud.drawGameOver(ctx);
        return;
    }

    // Draw game objects
    if (player && player.alive) {
        player.draw(ctx);
    }

    enemies.draw(ctx);
    bullets.draw(ctx);
    particles.draw(ctx);

    // Draw HUD on top
    hud.draw(ctx);
}

/**
 * Reset game state
 */
function resetGame() {
    gameState.score = 0;
    gameState.coins = 0;
    gameState.kills = 0;
    gameState.timeAlive = 0;
    gameState.isPaused = false;
    gameState.isGameOver = false;

    hud.isPaused = false;

    // Clear all game objects
    bullets.clearAll();
    enemies.clearAll();
    particles.particles = [];

    // Create new player
    player = new Player(gameWidth / 2, gameHeight - 80);
}

// Start game when page loads
window.addEventListener('DOMContentLoaded', () => {
    initGame();
});

// Handle visibility change (pause when tab not visible)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && gameState.gameStarted && !gameState.isGameOver) {
        gameState.isPaused = true;
        hud.isPaused = true;
    }
});