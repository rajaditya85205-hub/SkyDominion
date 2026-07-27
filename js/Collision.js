// ============================================
// COLLISION SYSTEM
// Handles collision detection and response
// ============================================

class CollisionManager {
    constructor() {}

    /**
     * Check collisions between player and enemies
     */
    checkPlayerEnemyCollisions() {
        if (!player || !player.alive) return;

        const playerBounds = player.getBounds();

        for (const enemy of enemies.getEnemies()) {
            const enemyBounds = enemy.getBounds();

            if (checkAABBCollision(playerBounds, enemyBounds)) {
                if (player.invincibilityTimer <= 0) {
                    player.takeDamage(enemy.damage);
                    player.invincibilityTimer = 0.5; // 0.5 sec of invincibility
                }
            }
        }
    }

    /**
     * Check collisions between player bullets and enemies
     */
    checkBulletEnemyCollisions() {
        for (let i = bullets.playerBullets.length - 1; i >= 0; i--) {
            const bullet = bullets.playerBullets[i];
            const bulletBounds = bullet.getBounds();

            for (let j = enemies.getEnemies().length - 1; j >= 0; j--) {
                const enemy = enemies.getEnemies()[j];
                const enemyBounds = enemy.getBounds();

                if (checkAABBCollision(bulletBounds, enemyBounds)) {
                    // Hit detected
                    enemy.takeDamage(bullet.damage);
                    bullet.active = false;

                    // Award points
                    let score = 10 * player.damage;
                    if (bullet.isCritical) {
                        score *= 1.5;
                    }
                    gameState.score += Math.ceil(score);

                    // Check if enemy died
                    if (!enemy.active) {
                        gameState.score += 100;
                        let coins = enemy.coins;
                        if (powerups.activePowerUps[POWERUP_TYPES.COIN_BOOST]) {
                            coins *= 2;
                        }
                        gameState.coins += coins;
                        gameState.kills++;
                    }

                    break; // Bullet hit one enemy
                }
            }
        }
    }

    /**
     * Check collisions between player and enemy bullets
     */
    checkPlayerBulletCollisions() {
        if (!player || !player.alive) return;

        const playerBounds = player.getBounds();

        for (let i = bullets.enemyBullets.length - 1; i >= 0; i--) {
            const bullet = bullets.enemyBullets[i];
            const bulletBounds = bullet.getBounds();

            if (checkAABBCollision(playerBounds, bulletBounds)) {
                if (player.invincibilityTimer <= 0) {
                    player.takeDamage(bullet.damage);
                    player.invincibilityTimer = 0.3;
                    bullet.active = false;
                }
            }
        }
    }

    update() {
        this.checkPlayerEnemyCollisions();
        this.checkBulletEnemyCollisions();
        this.checkPlayerBulletCollisions();
    }
}

// Create global collision manager
const collision = new CollisionManager();