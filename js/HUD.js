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

        // Level
        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 22px Arial';
        ctx.fillText(`Lvl ${xpSystem.level}`, padding, yOffset);
        yOffset += 30;

        // XP bar
        const barWidth = 150;
        const barHeight = 8;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(padding, yOffset, barWidth, barHeight);
        const xpPercent = xpSystem.xp / xpSystem.xpToLevel;
        ctx.fillStyle = '#ffeb3b';
        ctx.fillRect(padding, yOffset, barWidth * xpPercent, barHeight);
        ctx.strokeStyle = '#ffeb3b';
        ctx.lineWidth = 1;
        ctx.strokeRect(padding, yOffset, barWidth, barHeight);
        yOffset += 20;

        // Weapon info
        ctx.fillStyle = '#00ffff';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(`Weapon: ${player.currentWeapon.name} (Lvl ${player.currentWeapon.level})`, padding, yOffset);
        yOffset += 25;

        // Health
        if (player && player.alive) {
            ctx.fillStyle = player.health > 30 ? '#00ff00' : '#ff6b00';
            ctx.font = 'bold 18px Arial';
            ctx.fillText(`Health: ${Math.ceil(player.health)}/${player.maxHealth}`, padding, yOffset);
            yOffset += 25;

            // Shield
            ctx.fillStyle = player.shield > 0 ? '#00d4ff' : '#666666';
            ctx.fillText(`Shield: ${Math.ceil(player.shield)}/${player.maxShield}`, padding, yOffset);
            yOffset += 25;
        }

        // Score
        ctx.fillStyle = '#ffff00';
        ctx.fillText(`Score: ${gameState.score}`, padding, yOffset);
        yOffset += 25;

        // Coins (with coin boost indicator)
        ctx.fillStyle = powerups.activePowerUps[POWERUP_TYPES.COIN_BOOST] ? '#ffff00' : '#ffd700';
        ctx.fillText(`Coins: ${gameState.coins}`, padding, yOffset);
        if (powerups.activePowerUps[POWERUP_TYPES.COIN_BOOST]) {
            ctx.fillText(` [2x]`, padding + 140, yOffset);
        }
        yOffset += 25;

        // Kills
        ctx.fillStyle = '#ff6b00';
        ctx.fillText(`Kills: ${gameState.kills}`, padding, yOffset);

        // Active powerups (top right)
        let activePUX = gameWidth - padding - 150;
        let activePUY = padding;
        const activePUList = Object.keys(powerups.activePowerUps);
        if (activePUList.length > 0) {
            ctx.fillStyle = '#ffeb3b';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'right';
            ctx.fillText('Active PowerUps:', gameWidth - padding, activePUY);
            activePUY += 20;
            for (const type of activePUList) {
                const duration = powerups.activePowerUps[type].toFixed(1);
                ctx.fillText(`${type}: ${duration}s`, gameWidth - padding, activePUY);
                activePUY += 18;
            }
        }

        // FPS counter (bottom right)
        if (this.showFPS) {
            ctx.fillStyle = '#00ff00';
            ctx.textAlign = 'right';
            ctx.font = 'bold 16px Arial';
            ctx.fillText(`FPS: ${this.fpsCounter}`, gameWidth - padding, gameHeight - padding);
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
        yOffset += 40;
        ctx.fillText(`Reached Level: ${xpSystem.level}`, gameWidth / 2, yOffset);

        // Instructions
        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 18px Arial';
        yOffset += 60;
        ctx.fillText('Press SPACE/R to Restart or Q to Quit', gameWidth / 2, yOffset);
    }
}

// Create global HUD
const hud = new HUD();