// ============================================
// PLAYER SYSTEM
// Handles player aircraft and stats
// ============================================

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;

        // Stats
        this.health = 100;
        this.maxHealth = 100;
        this.shield = 50;
        this.maxShield = 50;
        this.speed = 300;
        this.damage = 1;
        this.fireRate = 5; // bullets per second
        this.criticalChance = 0.1; // 10% chance
        this.alive = true;

        // Weapon system
        this.currentWeapon = new Weapon(WEAPON_TYPES.NORMAL);

        // State
        this.vx = 0;
        this.vy = 0;
        this.shootTimer = 0;
        this.damageFlash = 0;
        this.invincibilityTimer = 0;
    }

    switchWeapon(weaponType) {
        if (this.currentWeapon.type === weaponType) {
            this.currentWeapon.upgrade();
        } else {
            this.currentWeapon = new Weapon(weaponType);
        }
    }

    update(deltaTime) {
        // Movement input
        const inputX = input.getInputX();
        const inputY = input.getInputY();

        // Touch input
        if (input.isTouching) {
            const touch = input.getTouchPosition();
            const touchCenterX = touch.x;
            const screenCenterX = gameWidth / 2;

            if (touchCenterX < screenCenterX - 50) {
                this.vx = -this.speed;
            } else if (touchCenterX > screenCenterX + 50) {
                this.vx = this.speed;
            } else {
                this.vx = 0;
            }
        } else {
            this.vx = inputX * this.speed;
        }

        // Apply velocity
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        // Keep player in bounds
        this.x = clamp(this.x, this.width / 2, gameWidth - this.width / 2);
        this.y = clamp(this.y, this.height / 2, gameHeight - 20);

        // Auto-shoot with current weapon
        this.shootTimer += deltaTime;
        const shootInterval = 1 / this.fireRate;
        if (this.shootTimer >= shootInterval) {
            this.shoot();
            this.shootTimer = 0;
        }

        // Update timers
        if (this.damageFlash > 0) this.damageFlash -= deltaTime;
        if (this.invincibilityTimer > 0) this.invincibilityTimer -= deltaTime;
    }

    shoot() {
        this.currentWeapon.shoot(this.x, this.y, bullets);
    }

    draw(ctx) {
        // Flashing when hit
        if (this.damageFlash > 0 && Math.sin(this.damageFlash * 20) > 0) {
            ctx.globalAlpha = 0.5;
        }

        // Draw player aircraft
        ctx.fillStyle = '#00ff00';
        ctx.strokeStyle = '#00aa00';
        ctx.lineWidth = 2;

        // Cockpit
        ctx.fillRect(this.x - 5, this.y - 15, 10, 10);
        ctx.fillRect(this.x - this.width / 2, this.y - 5, this.width, 15);

        // Wings
        ctx.fillRect(this.x - this.width * 0.6, this.y - 2, this.width * 0.2, 8);
        ctx.fillRect(this.x + this.width * 0.4, this.y - 2, this.width * 0.2, 8);

        // Engine flames (simple)
        ctx.fillStyle = '#ff6b00';
        ctx.beginPath();
        ctx.moveTo(this.x - 5, this.y + 15);
        ctx.lineTo(this.x + 5, this.y + 15);
        ctx.lineTo(this.x, this.y + 25);
        ctx.fill();

        ctx.globalAlpha = 1;

        // Shield indicator
        if (this.shield > 0) {
            ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.width, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    takeDamage(amount) {
        // Shield absorbs damage first
        const shieldAbsorb = Math.min(this.shield, amount);
        this.shield -= shieldAbsorb;
        const remainingDamage = amount - shieldAbsorb;

        // Then health
        if (remainingDamage > 0) {
            this.health -= remainingDamage;
        }

        this.damageFlash = 0.3;

        if (this.health <= 0) {
            this.die();
        }
    }

    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
    }

    restoreShield(amount) {
        this.shield = Math.min(this.maxShield, this.shield + amount);
    }

    die() {
        this.alive = false;
        particles.createExplosion(this.x, this.y, 30, '#ff6b00');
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

// Create global player
let player = null;