// ============================================
// BULLET SYSTEM
// Handles player projectiles
// ============================================

class Bullet {
    constructor(x, y, vx, vy, damage = 1, owner = 'player', color = '#00d4ff', type = 'normal', isMissile = false) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.damage = damage;
        this.owner = owner; // 'player' or 'enemy'
        this.color = color;
        this.type = type;
        this.isMissile = isMissile;
        this.width = isMissile ? 12 : 4;
        this.height = isMissile ? 16 : 12;
        this.active = true;
        this.rotation = 0;

        // Critical hit calculation
        if (owner === 'player' && player && player.criticalChance) {
            if (Math.random() < player.criticalChance) {
                this.damage *= 2;
                this.isCritical = true;
            }
        }
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        // Missile tracking (simple)
        if (this.isMissile && this.owner === 'player') {
            // Find nearest enemy
            let nearest = null;
            let nearestDist = 200;
            for (const enemy of enemies.getEnemies()) {
                const dist = distance(this.x, this.y, enemy.x, enemy.y);
                if (dist < nearestDist) {
                    nearest = enemy;
                    nearestDist = dist;
                }
            }
            if (nearest) {
                const angle = Math.atan2(nearest.y - this.y, nearest.x - this.x);
                const turnSpeed = 5;
                const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                this.vx = Math.cos(angle) * speed * 0.8 + this.vx * 0.2;
                this.vy = Math.sin(angle) * speed * 0.8 + this.vy * 0.2;
            }
        }

        // Rotation for missiles
        if (this.isMissile) {
            this.rotation = Math.atan2(this.vy, this.vx);
        }

        // Deactivate if out of bounds
        if (this.y < -50 || this.y > gameHeight + 50 || 
            this.x < -50 || this.x > gameWidth + 50) {
            this.active = false;
        }
    }

    draw(ctx) {
        if (this.isMissile) {
            this.drawMissile(ctx);
        } else {
            this.drawNormalBullet(ctx);
        }
    }

    drawNormalBullet(ctx) {
        if (this.owner === 'player') {
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 8;
        } else {
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 8;
        }

        ctx.fillRect(this.x - this.width / 2, this.y, this.width, this.height);

        // Critical indicator
        if (this.isCritical) {
            ctx.strokeStyle = '#ffff00';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(this.x, this.y + this.height / 2, this.width + 2, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.shadowBlur = 0;
    }

    drawMissile(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Missile body
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 12;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        // Missile tip
        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.moveTo(this.width / 2, 0);
        ctx.lineTo(this.width / 2 + 4, -3);
        ctx.lineTo(this.width / 2 + 4, 3);
        ctx.fill();

        ctx.restore();
        ctx.shadowBlur = 0;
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

class BulletManager {
    constructor() {
        this.playerBullets = [];
        this.enemyBullets = [];
    }

    firePlayerBullet(x, y, vx = 0, vy = -500, damage = 1, color = '#00d4ff', type = 'normal', isMissile = false) {
        const bullet = new Bullet(x, y, vx, vy, damage, 'player', color, type, isMissile);
        this.playerBullets.push(bullet);
    }

    fireEnemyBullet(x, y, vx = 0, vy = 300, damage = 1) {
        const bullet = new Bullet(x, y, vx, vy, damage, 'enemy', '#ff4444', 'enemy');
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