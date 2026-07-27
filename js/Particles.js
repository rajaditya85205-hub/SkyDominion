// ============================================
// PARTICLE SYSTEM
// Handles visual effects like explosions
// ============================================

class Particle {
    constructor(x, y, vx, vy, life, color, size) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.life = life;
        this.maxLife = life;
        this.color = color;
        this.size = size;
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
        this.vy += 200 * deltaTime; // Gravity
        this.life -= deltaTime;
    }

    draw(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    isAlive() {
        return this.life > 0;
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    createExplosion(x, y, count = 12, color = '#ff6b00') {
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = randomFloat(100, 300);
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            const life = randomFloat(0.4, 0.8);
            const size = randomFloat(3, 8);

            this.particles.push(new Particle(x, y, vx, vy, life, color, size));
        }
    }

    createSmoke(x, y, count = 6, color = '#888888') {
        for (let i = 0; i < count; i++) {
            const vx = randomFloat(-50, 50);
            const vy = randomFloat(-100, -20);
            const life = randomFloat(0.5, 1.0);
            const size = randomFloat(4, 10);

            this.particles.push(new Particle(x, y, vx, vy, life, color, size));
        }
    }

    createCoinSpark(x, y, count = 8) {
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = randomFloat(100, 200);
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            const life = randomFloat(0.3, 0.6);
            const size = 2;

            this.particles.push(new Particle(x, y, vx, vy, life, '#ffeb3b', size));
        }
    }

    createLaserFlash(x, y, count = 5) {
        for (let i = 0; i < count; i++) {
            const angle = randomFloat(0, Math.PI * 2);
            const speed = randomFloat(150, 250);
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            const life = randomFloat(0.2, 0.4);
            const size = randomFloat(2, 4);

            this.particles.push(new Particle(x, y, vx, vy, life, '#ff0000', size));
        }
    }

    createMissileSmoke(x, y, count = 3) {
        for (let i = 0; i < count; i++) {
            const vx = randomFloat(-30, 30);
            const vy = randomFloat(-50, -20);
            const life = randomFloat(0.3, 0.6);
            const size = randomFloat(3, 6);

            this.particles.push(new Particle(x, y, vx, vy, life, '#888888', size));
        }
    }

    update(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update(deltaTime);
            if (!this.particles[i].isAlive()) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        for (const particle of this.particles) {
            particle.draw(ctx);
        }
    }
}

// Create global particle system
const particles = new ParticleSystem();