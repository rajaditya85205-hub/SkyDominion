// ============================================
// WEAPON SYSTEM
// Handles different weapon types and stats
// ============================================

const WEAPON_TYPES = {
    NORMAL: 'normal',
    DOUBLE: 'double',
    TRIPLE: 'triple',
    RAPID: 'rapid',
    LASER: 'laser',
    MISSILE: 'missile',
    PLASMA: 'plasma',
    SPREAD: 'spread'
};

class Weapon {
    constructor(type = WEAPON_TYPES.NORMAL) {
        this.type = type;
        this.level = 1;
        this.updateStats();
    }

    updateStats() {
        const weaponStats = {
            [WEAPON_TYPES.NORMAL]: {
                damage: 1,
                fireRate: 5,
                bulletSpeed: 500,
                spread: 0,
                color: '#00d4ff',
                name: 'Normal Cannon'
            },
            [WEAPON_TYPES.DOUBLE]: {
                damage: 1.2,
                fireRate: 5,
                bulletSpeed: 500,
                spread: 15,
                color: '#00ffff',
                name: 'Double Shot'
            },
            [WEAPON_TYPES.TRIPLE]: {
                damage: 0.9,
                fireRate: 4,
                bulletSpeed: 480,
                spread: 25,
                color: '#00ff88',
                name: 'Triple Shot'
            },
            [WEAPON_TYPES.RAPID]: {
                damage: 0.6,
                fireRate: 10,
                bulletSpeed: 450,
                spread: 5,
                color: '#ffff00',
                name: 'Rapid Fire'
            },
            [WEAPON_TYPES.LASER]: {
                damage: 2,
                fireRate: 2,
                bulletSpeed: 800,
                spread: 0,
                color: '#ff0000',
                name: 'Laser Beam'
            },
            [WEAPON_TYPES.MISSILE]: {
                damage: 3,
                fireRate: 1.5,
                bulletSpeed: 300,
                spread: 0,
                color: '#ff6b00',
                name: 'Missile'
            },
            [WEAPON_TYPES.PLASMA]: {
                damage: 1.5,
                fireRate: 3,
                bulletSpeed: 550,
                spread: 10,
                color: '#ff00ff',
                name: 'Plasma Cannon'
            },
            [WEAPON_TYPES.SPREAD]: {
                damage: 0.8,
                fireRate: 3,
                bulletSpeed: 450,
                spread: 45,
                color: '#ffff00',
                name: 'Spread Shot'
            }
        };

        const stats = weaponStats[this.type] || weaponStats[WEAPON_TYPES.NORMAL];
        this.damage = stats.damage * (1 + (this.level - 1) * 0.15);
        this.fireRate = stats.fireRate * (1 + (this.level - 1) * 0.1);
        this.bulletSpeed = stats.bulletSpeed;
        this.spread = stats.spread;
        this.color = stats.color;
        this.name = stats.name;
    }

    upgrade() {
        this.level++;
        this.updateStats();
    }

    shoot(x, y, bulletManager) {
        switch (this.type) {
            case WEAPON_TYPES.NORMAL:
                this.shootNormal(x, y, bulletManager);
                break;
            case WEAPON_TYPES.DOUBLE:
                this.shootDouble(x, y, bulletManager);
                break;
            case WEAPON_TYPES.TRIPLE:
                this.shootTriple(x, y, bulletManager);
                break;
            case WEAPON_TYPES.RAPID:
                this.shootRapid(x, y, bulletManager);
                break;
            case WEAPON_TYPES.LASER:
                this.shootLaser(x, y, bulletManager);
                break;
            case WEAPON_TYPES.MISSILE:
                this.shootMissile(x, y, bulletManager);
                break;
            case WEAPON_TYPES.PLASMA:
                this.shootPlasma(x, y, bulletManager);
                break;
            case WEAPON_TYPES.SPREAD:
                this.shootSpread(x, y, bulletManager);
                break;
        }
    }

    shootNormal(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x, y - 20, 0, -this.bulletSpeed, this.damage, this.color, this.type);
    }

    shootDouble(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x - 8, y - 20, -this.spread, -this.bulletSpeed, this.damage, this.color, this.type);
        bulletManager.firePlayerBullet(x + 8, y - 20, this.spread, -this.bulletSpeed, this.damage, this.color, this.type);
    }

    shootTriple(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x, y - 20, 0, -this.bulletSpeed, this.damage, this.color, this.type);
        bulletManager.firePlayerBullet(x - 12, y - 20, -this.spread, -this.bulletSpeed, this.damage, this.color, this.type);
        bulletManager.firePlayerBullet(x + 12, y - 20, this.spread, -this.bulletSpeed, this.damage, this.color, this.type);
    }

    shootRapid(x, y, bulletManager) {
        const offsetX = randomFloat(-5, 5);
        bulletManager.firePlayerBullet(x + offsetX, y - 20, 0, -this.bulletSpeed, this.damage, this.color, this.type);
    }

    shootLaser(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x, y - 20, 0, -this.bulletSpeed, this.damage, this.color, this.type);
        particles.createLaserFlash(x, y - 20);
    }

    shootMissile(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x, y - 20, 0, -this.bulletSpeed, this.damage, this.color, this.type, true);
        particles.createMissileSmoke(x, y - 20);
    }

    shootPlasma(x, y, bulletManager) {
        bulletManager.firePlayerBullet(x - 6, y - 20, -30, -this.bulletSpeed, this.damage, this.color, this.type);
        bulletManager.firePlayerBullet(x + 6, y - 20, 30, -this.bulletSpeed, this.damage, this.color, this.type);
    }

    shootSpread(x, y, bulletManager) {
        for (let i = -2; i <= 2; i++) {
            const angle = (i * this.spread) * Math.PI / 180;
            const vx = Math.sin(angle) * this.bulletSpeed;
            const vy = -Math.cos(angle) * this.bulletSpeed;
            bulletManager.firePlayerBullet(x, y - 20, vx, vy, this.damage, this.color, this.type);
        }
    }
}

const WEAPON_LIST = Object.values(WEAPON_TYPES);