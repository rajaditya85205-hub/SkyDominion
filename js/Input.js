// ============================================
// INPUT MANAGER
// Handles keyboard, mouse, and touch input
// ============================================

class InputManager {
    constructor() {
        this.keys = {};
        this.mouseX = 0;
        this.mouseY = 0;
        this.touchX = 0;
        this.touchY = 0;
        this.isTouching = false;
        this.isPaused = false;

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            if (e.key === ' ') {
                e.preventDefault();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });

        // Mouse events
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Touch events
        window.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                this.touchX = e.touches[0].clientX;
                this.touchY = e.touches[0].clientY;
                this.isTouching = true;
            }
        });

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.touchX = e.touches[0].clientX;
                this.touchY = e.touches[0].clientY;
            }
        });

        window.addEventListener('touchend', () => {
            this.isTouching = false;
        });
    }

    isKeyPressed(key) {
        return this.keys[key.toLowerCase()] || false;
    }

    getInputX() {
        // Keyboard input (A/D or Arrow keys)
        if (this.isKeyPressed('a') || this.isKeyPressed('arrowleft')) return -1;
        if (this.isKeyPressed('d') || this.isKeyPressed('arrowright')) return 1;
        return 0;
    }

    getInputY() {
        // Keyboard input (W/S or Arrow keys)
        if (this.isKeyPressed('w') || this.isKeyPressed('arrowup')) return -1;
        if (this.isKeyPressed('s') || this.isKeyPressed('arrowdown')) return 1;
        return 0;
    }

    getTouchPosition() {
        return {
            x: this.touchX,
            y: this.touchY,
            active: this.isTouching
        };
    }

    getMousePosition() {
        return {
            x: this.mouseX,
            y: this.mouseY
        };
    }
}

// Create global input manager
const input = new InputManager();