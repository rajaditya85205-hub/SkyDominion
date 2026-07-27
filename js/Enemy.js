// ============================================
// ENEMY SYSTEM
// Handles enemy aircraft and AI
// ============================================

class Enemy {
    constructor(x, y, type = 'scout', difficulty = 1) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.difficulty = difficulty;

        // Enemy types with different stats
        this.stats = {
            scout: { width: 30, height: 30, health: 1, damage: 1, speed: 150, fireRate: 2 },
            fighter: { width: 35, height: 35, health: 2, damage: 2, speed: 180, fireRate: 1.5 },
            bomber: { width: 50, height: 40, health: 5, damage: 3, speed: 100, fireRate: 1 }
        };

        const stat = this.stats[type] || this.stats.scout;
        this.width = stat.width;
        this.height = stat.height;
        this.maxHealth = Math.ceil(stat.health * (1 + difficulty * 0.1));
        this.health = this.maxHealth;
        this.damage = stat.damage;
        this.speed = stat.speed;
        this.fireRate = stat.fireRate;

        this.vx = randomFloat(-100, 100);
        this.vy = this.speed;
        this.shootTimer = randomFloat(0, 1 / this.fireRate);
        this.waveTimer = 0;
        this.active = true;
        this.coins = randomInt(5, 15);
        this.xpValue = randomInt(10, 30);
    }

    update(deltaTime) {
        // Movement pattern - wave motion
        this.waveTimer += deltaTime;
        this.x += Math.sin(this.waveTimer * 2) * 50 * deltaTime;
        this.y += this.vy * deltaTime;

        // Keep within horizontal bounds
        this.x = clamp(this.x, this.width / 2, gameWidth - this.width / 2);

        // Deactivate if off-screen
        if (this.y > gameHeight + 100) {
            this.active = false;
        }

        // Shoot timer
        this.shootTimer += deltaTime;
        if (this.shootTimer >= 1 / this.fireRate) {
            this.shoot();
            this.shootTimer = 0;
        }
    }

    shoot() {
        // Enemy shoots downward with slight spread
        const spread = randomFloat(-30, 30);
        bullets.fireEnemyBullet(this.x, this.y + this.height / 2, spread, 300, this.damage);
    }

    draw(ctx) {
        // Draw enemy aircraft
        ctx.fillStyle = '#ff4444';
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 2;

        // Main body
        ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);

        // Wings
        ctx.fillRect(this.x - this.width * 0.6, this.y - this.height * 0.2, this.width * 0.2, this.height * 0.4);
        ctx.fillRect(this.x + this.width * 0.4, this.y - this.height * 0.2, this.width * 0.2, this.height * 0.4);

        // Health bar if damaged
        if (this.health < this.maxHealth) {
            const barWidth = this.width;
            const barHeight = 4;
            const healthPercent = this.health / this.maxHealth;

            ctx.fillStyle = '#ff0000';
            ctx.fillRect(this.x - barWidth / 2, this.y - this.height / 2 - 10, barWidth, barHeight);

            ctx.fillStyle = '#00ff00';
            ctx.fillRect(this.x - barWidth / 2, this.y - this.height / 2 - 10, barWidth * healthPercent, barHeight);
        }
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.active = false;
        particles.createExplosion(this.x, this.y, 15, '#ff6b00');

        // Drop powerup occasionally
        if (Math.random() < 0.25) {
            powerups.spawn(this.x, this.y);
        }

        // Give XP
        xpSystem.addXP(this.xpValue);
    }

    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height / 2,
            width: this.width,
            height: this.height
        };
    }
}

class EnemyManager {
    constructor() {
        this.enemies = [];
        this.spawnTimer = 0;
        this.spawnRate = 1; // enemies per second
        this.difficulty = 1;
    }

    update(deltaTime) {
        // Update spawn difficulty
        this.difficulty = 1 + (gameState.score / 1000) * 0.1;
        this.spawnRate = 1 + (gameState.score / 5000);

        // Spawn new enemies
        this.spawnTimer += deltaTime;
        const spawnInterval = 1 / this.spawnRate;

        if (this.spawnTimer >= spawnInterval) {
            this.spawn();
            this.spawnTimer = 0;
        }

        // Update all enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            this.enemies[i].update(deltaTime);
            if (!this.enemies[i].active) {
                this.enemies.splice(i, 1);
            }
        }
    }

    spawn() {
        const types = ['scout', 'fighter', 'bomber'];
        const type = types[randomInt(0, 2)];
        const x = randomInt(40, gameWidth - 40);
        const y = -30;

        const enemy = new Enemy(x, y, type, this.difficulty);
        this.enemies.push(enemy);
    }

    draw(ctx) {
        for (const enemy of this.enemies) {
            enemy.draw(ctx);
        }
    }

    getEnemies() {
        return this.enemies;
    }

    clearAll() {
        this.enemies = [];
    }
}

// Create global enemy manager
const enemies = new EnemyManager();