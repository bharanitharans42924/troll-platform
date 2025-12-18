export class GameState {
    constructor() {
        this.deaths = 0;
        this.level = 1;

        this.levelDisplay = document.getElementById('levelDisplay');
        this.deathDisplay = document.getElementById('deathDisplay');
        this.overlay = document.getElementById('messageOverlay');
        this.messageTitle = document.getElementById('messageTitle');
        this.messageSubtitle = document.getElementById('messageSubtitle');

        this.overlay.style.display = 'none'; // Ensure hidden initially
    }

    addDeath() {
        this.deaths++;
        this.updateUI();
    }

    setLevel(level) {
        this.level = level;
        this.updateUI();
    }

    updateUI() {
        if (this.levelDisplay) this.levelDisplay.textContent = this.level;
        if (this.deathDisplay) this.deathDisplay.textContent = this.deaths;
    }

    showMessage(title, subtitle, duration = 2000, callback) {
        if (this.title) this.messageTitle.textContent = title;
        if (this.subtitle) this.messageSubtitle.textContent = subtitle;
        this.overlay.style.display = 'flex';

        setTimeout(() => {
            this.overlay.style.display = 'none';
            if (callback) callback();
        }, duration);
    }
}
