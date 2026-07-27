// ============================================
// BULLET SYSTEM
// Handles player projectiles
// ============================================

class Bullet {
    constructor(x, y, vx, vy, damage = 1, owner = 'player') {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.damage = damage;
        this.owner = owner; // 'player' or 'enemy'
        this.width = 4;
        this.height = 12;
        this.active = true;
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        // Deactivate if out of bounds
        if (this.y < -50 || this.y > gameHeight + 50 || 
            this.x < -50 || this.x > gameWidth + 50) {
            this.active = false;
        }
    }

    draw(ctx) {
        if (this.owner === 'player') {
            // Player bullet - cyan/blue
            ctx.fillStyle = '#00d4ff';
            ctx.shadowColor = '#00d4ff';
            ctx.shadowBlur = 8;
        } else {
            // Enemy bullet - red
            ctx.fillStyle = '#ff4444';
            ctx.shadowColor = '#ff4444';
            ctx.shadowBlur = 8;
        }

        ctx.fillRect(this.x - this.width / 2, this.y, this.width, this.height);
        ctx.shadowBlur = 0;
    }

    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}

class BulletManager {
    constructor() {
        this.playerBullets = [];
        this.enemyBullets = [];
    }

    firePlayerBullet(x, y, vx = 0, vy = -500, damage = 1) {
        const bullet = new Bullet(x, y, vx, vy, damage, 'player');
        this.playerBullets.push(bullet);
    }

    fireEnemyBullet(x, y, vx = 0, vy = 300, damage = 1) {
        const bullet = new Bullet(x, y, vx, vy, damage, 'enemy');
        this.enemyBullets.push(bullet);
    }

    update(deltaTime) {
        // Update player bullets
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            this.playerBullets[i].update(deltaTime);
            if (!this.playerBullets[i].active) {
                this.playerBullets.splice(i, 1);
            }
        }

        // Update enemy bullets
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            this.enemyBullets[i].update(deltaTime);
            if (!this.enemyBullets[i].active) {
                this.enemyBullets.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        for (const bullet of this.playerBullets) {
            bullet.draw(ctx);
        }
        for (const bullet of this.enemyBullets) {
            bullet.draw(ctx);
        }
    }

    clearAll() {
        this.playerBullets = [];
        this.enemyBullets = [];
    }
}

// Create global bullet manager
const bullets = new BulletManager();