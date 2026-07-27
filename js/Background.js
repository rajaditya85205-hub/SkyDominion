// ============================================
// BACKGROUND SYSTEM
// Handles scrolling background
// ============================================

class Background {
    constructor() {
        this.scrollSpeed = 100; // pixels per second
        this.scrollOffset = 0;
        this.colors = [
            { sky: '#87ceeb', ground: '#e8f4f8' },
            { sky: '#ff9f00', ground: '#ffe0b2' },
            { sky: '#1a1a2e', ground: '#16213e' },
            { sky: '#0f3460', ground: '#16213e' }
        ];
        this.currentColorIndex = 0;
        this.colorChangeTimer = 0;
        this.colorChangeDuration = 60; // Change every 60 seconds
    }

    update(deltaTime) {
        this.scrollOffset += this.scrollSpeed * deltaTime;
        if (this.scrollOffset > gameHeight) {
            this.scrollOffset = 0;
        }

        // Change background color periodically
        this.colorChangeTimer += deltaTime;
        if (this.colorChangeTimer >= this.colorChangeDuration) {
            this.colorChangeTimer = 0;
            this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
        }
    }

    draw(ctx) {
        const color = this.colors[this.currentColorIndex];

        // Draw gradient sky
        const gradient = ctx.createLinearGradient(0, 0, 0, gameHeight);
        gradient.addColorStop(0, color.sky);
        gradient.addColorStop(1, color.ground);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, gameWidth, gameHeight);

        // Draw scrolling clouds/scenery
        this.drawClouds(ctx);
    }

    drawClouds(ctx) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        const cloudHeight = 40;
        const cloudSpacing = gameHeight / 3;

        for (let i = -1; i < 3; i++) {
            const y = (i * cloudSpacing - this.scrollOffset) % gameHeight;
            this.drawCloud(ctx, gameWidth / 4, y, 80, cloudHeight);
            this.drawCloud(ctx, gameWidth * 3 / 4, y + cloudHeight, 100, cloudHeight);
        }
    }

    drawCloud(ctx, x, y, width, height) {
        ctx.beginPath();
        ctx.arc(x, y, height / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + width / 3, y, height / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + width * 2 / 3, y, height / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Create global background
const background = new Background();