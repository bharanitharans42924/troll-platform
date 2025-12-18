import { Input } from './Input.js';
import { Physics } from './Physics.js';
import { LevelManager } from './LevelManager.js';
import { Player } from './entities/Player.js';
import { GameState } from './GameState.js';

export class Game {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');

        // Set canvas size to window size for now
        this.canvas.width = 800;
        this.canvas.height = 600;

        this.state = new GameState();
        this.input = new Input();
        this.levelManager = new LevelManager(this);

        this.lastTime = 0;
        this.accumulator = 0;
        this.timeStep = 1000 / 60; // 60 FPS

        this.start();
    }

    start() {
        this.lastTime = performance.now();
        this.render();
        requestAnimationFrame((time) => this.loop(time));
    }

    loop(timestamp) {
        if (!this.lastTime) this.lastTime = timestamp;
        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        // if (deltaTime > 0.1) deltaTime = 0.1; 

        try {
            this.update(deltaTime);
        } catch (e) {
            console.error("Update Error:", e);
        }

        this.frameCount = (this.frameCount || 0) + 1;
        if (this.frameCount % 60 === 0) console.log('Loop running, dt:', deltaTime, 'FPS:', 1 / deltaTime);

        this.render();
        requestAnimationFrame((time) => this.loop(time));
    }

    update(dt) {
        this.levelManager.update(dt);
    }

    render() {
        // Garden Background
        // Sky
        this.ctx.fillStyle = '#87CEEB'; // Sky Blue
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Distant Grass/Hills (Background decoration)
        this.ctx.fillStyle = '#228B22'; // Forest Green
        this.ctx.beginPath();
        this.ctx.moveTo(0, 500);
        this.ctx.lineTo(200, 450);
        this.ctx.lineTo(400, 500);
        this.ctx.lineTo(600, 420);
        this.ctx.lineTo(800, 500);
        this.ctx.lineTo(800, 600);
        this.ctx.lineTo(0, 600);
        this.ctx.fill();

        // Sun
        this.ctx.fillStyle = '#FFD700'; // Gold
        this.ctx.beginPath();
        this.ctx.arc(700, 80, 40, 0, Math.PI * 2);
        this.ctx.fill();

        this.levelManager.render(this.ctx);
    }
}
