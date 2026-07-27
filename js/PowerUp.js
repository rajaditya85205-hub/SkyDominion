// ============================================
// POWERUP SYSTEM
// Handles collectible powerups from enemies
// ============================================

const POWERUP_TYPES = {
    RAPID_FIRE: 'rapidFire',
    TRIPLE_SHOT: 'tripleShot',
    LASER: 'laser',
    MISSILE: 'missile',
    SHIELD: 'shield',
    HEALTH: 'health',
    MAGNET: 'magnet',
    BOMB: 'bomb',
    INVINCIBILITY: 'invincibility',
    COIN_BOOST: 'coinBoost',
    XP_BOOST: 'xpBoost'
};

class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.width = 20;
        this.height = 20;
        this.active = true;
        this.lifeTime = 15; // seconds before despawn
        this.age = 0;
        this.floatY = 0;
        this.floatTimer = 0;
        this.collected = false;

        this.defineStats();
    }

    defineStats() {
        const stats = {
            [POWERUP_TYPES.RAPID_FIRE]: { color: '#ffff00', symbol: 'F', effect: 'Rapid Fire' },
            [POWERUP_TYPES.TRIPLE_SHOT]: { color: '#00ff88', symbol: 'T', effect: 'Triple Shot' },
            [POWERUP_TYPES.LASER]: { color: '#ff0000', symbol: 'L', effect: 'Laser' },
            [POWERUP_TYPES.MISSILE]: { color: '#ff6b00', symbol: 'M', effect: 'Missile' },
            [POWERUP_TYPES.SHIELD]: { color: '#00d4ff', symbol: 'S', effect: 'Shield +50' },
            [POWERUP_TYPES.HEALTH]: { color: '#00ff00', symbol: 'H', effect: 'Health +30' },
            [POWERUP_TYPES.MAGNET]: { color: '#ffeb3b', symbol: 'C', effect: 'Coin Magnet' },
            [POWERUP_TYPES.BOMB]: { color: '#ff4444', symbol: 'B', effect: 'Bomb' },
            [POWERUP_TYPES.INVINCIBILITY]: { color: '#ffffff', symbol: 'I', effect: 'Invincible' },
            [POWERUP_TYPES.COIN_BOOST]: { color: '#ffd700', symbol: '$', effect: '2x Coins' },
            [POWERUP_TYPES.XP_BOOST]: { color: '#ff00ff', symbol: 'X', effect: '2x XP' }
        };

        const stat = stats[this.type] || stats[POWERUP_TYPES.SHIELD];
        this.color = stat.color;
        this.symbol = stat.symbol;
        this.effect = stat.effect;
    }

    update(deltaTime, magnetX = null, magnetRadius = 0) {
        this.age += deltaTime;
        if (this.age >= this.lifeTime) {
            this.active = false;
            return;
        }

        // Floating animation
        this.floatTimer += deltaTime;
        this.floatY = Math.sin(this.floatTimer * 3) * 20;

        // Magnet attraction
        if (magnetX !== null) {
            const dist = distance(this.x, this.y, magnetX, 0);
            if (dist < magnetRadius) {
                const angle = Math.atan2(-this.y, magnetX - this.x);
                const speed = 300;
                this.x += Math.cos(angle) * speed * deltaTime;
                this.y += Math.sin(angle) * speed * deltaTime;

                if (dist < 30) {
                    this.collected = true;
                }
            }
        }
    }

    draw(ctx) {
        if (this.collected) return;

        ctx.save();
        ctx.translate(this.x, this.y + this.floatY);

        // Glow effect
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;

        // Draw powerup box
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        // Draw symbol
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.symbol, 0, 0);

        // Expiration indicator
        const alpha = 1 - (this.age / this.lifeTime);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, this.width, 0, Math.PI * 2 * alpha);
        ctx.stroke();

        ctx.restore();
    }

    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height / 2 + this.floatY,
            width: this.width,
            height: this.height
        };
    }
}

class PowerUpManager {
    constructor() {
        this.powerups = [];
        this.activePowerUps = {};
        this.magnetRadius = 0;
    }

    spawn(x, y, type = null) {
        if (!type) {
            type = WEAPON_LIST[randomInt(0, WEAPON_LIST.length - 1)];
            const rand = Math.random();
            if (rand < 0.3) type = POWERUP_TYPES.SHIELD;
            else if (rand < 0.5) type = POWERUP_TYPES.HEALTH;
            else if (rand < 0.65) type = POWERUP_TYPES.MAGNET;
            else if (rand < 0.8) type = POWERUP_TYPES.COIN_BOOST;
            else if (rand < 0.9) type = POWERUP_TYPES.XP_BOOST;
            else type = WEAPON_LIST[randomInt(0, WEAPON_LIST.length - 1)];
        }

        const powerup = new PowerUp(x + randomFloat(-20, 20), y + randomFloat(-20, 20), type);
        this.powerups.push(powerup);
    }

    collect(powerup, player) {
        powerup.collected = true;
        particles.createCoinSpark(powerup.x, powerup.y);

        switch (powerup.type) {
            case POWERUP_TYPES.RAPID_FIRE:
                player.switchWeapon(WEAPON_TYPES.RAPID);
                this.activatePowerUp(POWERUP_TYPES.RAPID_FIRE, 8);
                break;
            case POWERUP_TYPES.TRIPLE_SHOT:
                player.switchWeapon(WEAPON_TYPES.TRIPLE);
                this.activatePowerUp(POWERUP_TYPES.TRIPLE_SHOT, 8);
                break;
            case POWERUP_TYPES.LASER:
                player.switchWeapon(WEAPON_TYPES.LASER);
                this.activatePowerUp(POWERUP_TYPES.LASER, 6);
                break;
            case POWERUP_TYPES.MISSILE:
                player.switchWeapon(WEAPON_TYPES.MISSILE);
                this.activatePowerUp(POWERUP_TYPES.MISSILE, 6);
                break;
            case POWERUP_TYPES.SHIELD:
                player.restoreShield(50);
                gameState.score += 50;
                break;
            case POWERUP_TYPES.HEALTH:
                player.heal(30);
                gameState.score += 50;
                break;
            case POWERUP_TYPES.MAGNET:
                this.activatePowerUp(POWERUP_TYPES.MAGNET, 10);
                break;
            case POWERUP_TYPES.BOMB:
                this.triggerBomb(player);
                break;
            case POWERUP_TYPES.INVINCIBILITY:
                player.invincibilityTimer = 5;
                this.activatePowerUp(POWERUP_TYPES.INVINCIBILITY, 5);
                break;
            case POWERUP_TYPES.COIN_BOOST:
                this.activatePowerUp(POWERUP_TYPES.COIN_BOOST, 10);
                break;
            case POWERUP_TYPES.XP_BOOST:
                this.activatePowerUp(POWERUP_TYPES.XP_BOOST, 10);
                break;
        }
    }

    activatePowerUp(type, duration) {
        this.activePowerUps[type] = duration;
    }

    triggerBomb(player) {
        // Destroy all enemy bullets
        bullets.enemyBullets = [];
        // Damage all enemies
        for (const enemy of enemies.getEnemies()) {
            enemy.takeDamage(5);
        }
        particles.createExplosion(player.x, player.y, 30, '#ffff00');
        gameState.score += 500;
    }

    update(deltaTime, playerX = 0) {
        // Update powerup durations
        for (const type in this.activePowerUps) {
            this.activePowerUps[type] -= deltaTime;
            if (this.activePowerUps[type] <= 0) {
                delete this.activePowerUps[type];
            }
        }

        // Update magnet radius
        this.magnetRadius = this.activePowerUps[POWERUP_TYPES.MAGNET] ? 150 : 0;

        // Update powerups
        for (let i = this.powerups.length - 1; i >= 0; i--) {
            const pu = this.powerups[i];
            pu.update(deltaTime, playerX, this.magnetRadius);

            if (pu.collected || !pu.active) {
                this.powerups.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        for (const pu of this.powerups) {
            pu.draw(ctx);
        }
    }

    getPowerUps() {
        return this.powerups;
    }

    clearAll() {
        this.powerups = [];
        this.activePowerUps = {};
    }
}

const powerups = new PowerUpManager();