// ============================================
// HUD - HEAD UP DISPLAY
// Handles UI rendering on canvas
// ============================================

class HUD {
    constructor() {
        this.fpsCounter = 0;
        this.lastTime = Date.now();
        this.frameCount = 0;
        this.showFPS = true;
        this.isPaused = false;
    }

    update(deltaTime) {
        this.frameCount++;
        const currentTime = Date.now();
        if (currentTime - this.lastTime >= 1000) {
            this.fpsCounter = this.frameCount;
            this.frameCount = 0;
            this.lastTime = currentTime;
        }
    }

    draw(ctx) {
        // Draw HUD info
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'left';

        const padding = 15;
        let yOffset = 20;

        // Health
        if (player && player.alive) {
            ctx.fillStyle = player.health > 30 ? '#00ff00' : '#ff6b00';
            ctx.fillText(`Health: ${Math.ceil(player.health)}/${player.maxHealth}`, padding, yOffset);
            yOffset += 25;

            // Shield
            ctx.fillStyle = player.shield > 0 ? '#00d4ff' : '#666666';
            ctx.fillText(`Shield: ${Math.ceil(player.shield)}/${player.maxShield}`, padding, yOffset);
            yOffset += 25;
        }

        // Score
        ctx.fillStyle = '#ffeb3b';
        ctx.fillText(`Score: ${gameState.score}`, padding, yOffset);
        yOffset += 25;

        // Coins
        ctx.fillStyle = '#ffd700';
        ctx.fillText(`Coins: ${gameState.coins}`, padding, yOffset);
        yOffset += 25;

        // Kills
        ctx.fillStyle = '#ff6b00';
        ctx.fillText(`Kills: ${gameState.kills}`, padding, yOffset);

        // FPS counter (top right)
        if (this.showFPS) {
            ctx.fillStyle = '#00ff00';
            ctx.textAlign = 'right';
            ctx.fillText(`FPS: ${this.fpsCounter}`, gameWidth - padding, 20);
        }

        // Pause indicator
        if (this.isPaused) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, gameWidth, gameHeight);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 48px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('PAUSED', gameWidth / 2, gameHeight / 2);

            ctx.font = '20px Arial';
            ctx.fillText('Press SPACE to resume', gameWidth / 2, gameHeight / 2 + 50);
        }
    }

    drawGameOver(ctx) {
        // Semi-transparent overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fillRect(0, 0, gameWidth, gameHeight);

        // Game Over text
        ctx.fillStyle = '#ff6b00';
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', gameWidth / 2, gameHeight / 2 - 80);

        // Stats
        ctx.fillStyle = '#ffffff';
        ctx.font = '24px Arial';
        let yOffset = gameHeight / 2;

        ctx.fillText(`Final Score: ${gameState.score}`, gameWidth / 2, yOffset);
        yOffset += 40;
        ctx.fillText(`Coins Collected: ${gameState.coins}`, gameWidth / 2, yOffset);
        yOffset += 40;
        ctx.fillText(`Enemies Defeated: ${gameState.kills}`, gameWidth / 2, yOffset);
        yOffset += 40;
        ctx.fillText(`Time Survived: ${Math.floor(gameState.timeAlive)}s`, gameWidth / 2, yOffset);

        // Instructions
        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 18px Arial';
        yOffset += 60;
        ctx.fillText('Press R to Restart or Q to Quit', gameWidth / 2, yOffset);
    }
}

// Create global HUD
const hud = new HUD();