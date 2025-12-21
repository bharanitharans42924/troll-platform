export class Input {
    constructor() {
        this.keys = {};

        window.addEventListener('keydown', (e) => {
            console.log('Key down:', e.code);
            this.keys[e.code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        this.attachTouchControls();
    }

    attachTouchControls() {
        // Helper to bind touch events to keys
        const bindBtn = (id, validKeys) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            const setKey = (active) => {
                validKeys.forEach(key => this.keys[key] = active);
            };

            // Touch events
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); setKey(true); });
            btn.addEventListener('touchend', (e) => { e.preventDefault(); setKey(false); });

            // Mouse events (for testing on desktop)
            btn.addEventListener('mousedown', (e) => { e.preventDefault(); setKey(true); });
            btn.addEventListener('mouseup', (e) => { e.preventDefault(); setKey(false); });
            btn.addEventListener('mouseleave', (e) => { e.preventDefault(); setKey(false); });
        };

        bindBtn('btnLeft', ['ArrowLeft', 'KeyA']);
        bindBtn('btnRight', ['ArrowRight', 'KeyD']);
        bindBtn('btnJump', ['ArrowUp', 'Space', 'KeyW']);
    }

    isDown(key) {
        return !!this.keys[key];
    }
}
