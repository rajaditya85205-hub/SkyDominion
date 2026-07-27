// ============================================
// XP AND UPGRADE SYSTEM
// Handles leveling and stat upgrades
// ============================================

const UPGRADE_TYPES = {
    FIRE_RATE: 'fireRate',
    DAMAGE: 'damage',
    SHIELD: 'shield',
    HEALTH: 'health',
    SPEED: 'speed',
    CRITICAL: 'critical',
    MAGNET: 'magnet'
};

class XPSystem {
    constructor() {
        this.xp = 0;
        this.level = 1;
        this.xpToLevel = 100;
        this.totalXP = 0;
        this.pendingUpgrades = null;
        this.showUpgradeMenu = false;
        this.selectedUpgrade = null;
    }

    addXP(amount) {
        // Apply XP boost if active
        if (powerups.activePowerUps[POWERUP_TYPES.XP_BOOST]) {
            amount *= 2;
        }

        this.xp += amount;
        this.totalXP += amount;

        if (this.xp >= this.xpToLevel) {
            this.levelUp();
        }
    }

    levelUp() {
        this.xp -= this.xpToLevel;
        this.level++;
        this.xpToLevel = Math.floor(100 * Math.pow(1.15, this.level - 1));

        // Generate 3 random upgrades
        this.generateUpgrades();
        this.showUpgradeMenu = true;
    }

    generateUpgrades() {
        const upgrades = [
            {
                type: UPGRADE_TYPES.FIRE_RATE,
                name: '+10% Fire Rate',
                description: 'Shoot faster',
                icon: 'F',
                apply: () => { if (player) player.fireRate *= 1.1; }
            },
            {
                type: UPGRADE_TYPES.DAMAGE,
                name: '+15% Damage',
                description: 'Stronger shots',
                icon: 'D',
                apply: () => { if (player) player.damage *= 1.15; }
            },
            {
                type: UPGRADE_TYPES.SHIELD,
                name: '+25 Shield',
                description: 'More protection',
                icon: 'S',
                apply: () => { if (player) { player.maxShield += 25; player.shield = player.maxShield; } }
            },
            {
                type: UPGRADE_TYPES.HEALTH,
                name: '+20 Health',
                description: 'Increased HP',
                icon: 'H',
                apply: () => { if (player) { player.maxHealth += 20; player.health = player.maxHealth; } }
            },
            {
                type: UPGRADE_TYPES.SPEED,
                name: '+10% Speed',
                description: 'Move faster',
                icon: 'V',
                apply: () => { if (player) player.speed *= 1.1; }
            },
            {
                type: UPGRADE_TYPES.CRITICAL,
                name: '+5% Critical',
                description: 'Chance for 2x damage',
                icon: 'C',
                apply: () => { if (player) player.criticalChance = (player.criticalChance || 0) + 0.05; }
            },
            {
                type: UPGRADE_TYPES.MAGNET,
                name: '+50 Magnet Radius',
                description: 'Coins from farther',
                icon: 'M',
                apply: () => { gameState.magnetRadius = (gameState.magnetRadius || 100) + 50; }
            }
        ];

        // Shuffle and pick 3
        upgrades.sort(() => Math.random() - 0.5);
        this.pendingUpgrades = upgrades.slice(0, 3);
    }

    selectUpgrade(index) {
        if (index >= 0 && index < this.pendingUpgrades.length) {
            const upgrade = this.pendingUpgrades[index];
            upgrade.apply();
            this.showUpgradeMenu = false;
            this.pendingUpgrades = null;
            gameState.isPaused = false;
        }
    }

    drawUpgradeMenu(ctx) {
        if (!this.showUpgradeMenu || !this.pendingUpgrades) return;

        // Overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, gameWidth, gameHeight);

        // Title
        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('LEVEL UP!', gameWidth / 2, 80);
        ctx.fillText(`Level ${this.level}`, gameWidth / 2, 130);

        // Draw upgrades
        const startY = 200;
        const spacing = 150;

        for (let i = 0; i < this.pendingUpgrades.length; i++) {
            const upgrade = this.pendingUpgrades[i];
            const x = gameWidth / 2 - 280 + i * (550 / 2);
            const y = startY + i * spacing;

            // Calculate positions for horizontal layout
            const boxX = gameWidth / 6 + i * (gameWidth / 3 - 20);
            const boxY = startY;

            // Draw box
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.strokeStyle = '#ffeb3b';
            ctx.lineWidth = 3;
            ctx.fillRect(boxX - 80, boxY, 160, 160);
            ctx.strokeRect(boxX - 80, boxY, 160, 160);

            // Draw icon
            ctx.fillStyle = '#ffeb3b';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(upgrade.icon, boxX, boxY + 35);

            // Draw name
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 16px Arial';
            ctx.fillText(upgrade.name, boxX, boxY + 80);

            // Draw description
            ctx.fillStyle = '#cccccc';
            ctx.font = '12px Arial';
            ctx.fillText(upgrade.description, boxX, boxY + 110);

            // Draw number
            ctx.fillStyle = '#ffeb3b';
            ctx.font = 'bold 20px Arial';
            ctx.fillText(i + 1, boxX - 70, boxY + 25);
        }

        // Instructions
        ctx.fillStyle = '#ffffff';
        ctx.font = '18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Press 1, 2, or 3 to choose', gameWidth / 2, gameHeight - 50);
    }
}

const xpSystem = new XPSystem();