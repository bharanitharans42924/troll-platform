import { Physics } from '../Physics.js';

export class Player {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;

        this.vx = 0;
        this.vy = 0;
        this.speed = 300;
        this.jumpForce = -600;
        this.gravity = 1500;
        this.friction = 0.8;

        this.grounded = false;
    }

    update(dt) {
        // Level Mechanics Modifiers
        const level = this.game.levelManager.currentLevel;
        let leftKey = 'ArrowLeft';
        let rightKey = 'ArrowRight';
        let speedMult = 1;
        let gravityMult = 1;

        if (level === 11) { // Control Freak
            leftKey = 'ArrowRight';
            rightKey = 'ArrowLeft';
        }
        if (level === 12) { // Heavy Boots
            gravityMult = 2; // Double gravity
        }
        if (level === 13) { // The Wind
            this.vx -= 1000 * dt; // Constant push Left
        }
        if (level === 14) { // Superspeed
            speedMult = 2;
        }

        // Input
        // Note: KeyA/KeyD are strictly hardware keys, so we map the "Intent" (Left/Right)
        // If level 11, Intent Left means pressing Right Arrow.

        // Actually, easiest way is to swap what we check for.

        let moveLeft = this.game.input.isDown('ArrowLeft') || this.game.input.isDown('KeyA');
        let moveRight = this.game.input.isDown('ArrowRight') || this.game.input.isDown('KeyD');

        if (level === 11) {
            const temp = moveLeft;
            moveLeft = moveRight;
            moveRight = temp;
        }

        if (moveLeft) {
            this.vx = -this.speed * speedMult;
        } else if (moveRight) {
            this.vx = this.speed * speedMult;
        } else {
            this.vx *= this.friction;
        }

        if ((this.game.input.isDown('ArrowUp') || this.game.input.isDown('Space')) && this.grounded) {
            this.vy = this.jumpForce;
            if (level === 12) this.vy = this.jumpForce * 0.7; // Harder to jump in heavy gravity
            this.grounded = false;
        }

        // Gravity
        this.vy += (this.gravity * gravityMult) * dt;

        // Apply Velocity
        this.x += this.vx * dt;
        this.y += this.vy * dt;

        // Bounds Check
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > this.game.canvas.width) this.x = this.game.canvas.width - this.width;

        // Die if fallen off screen
        if (this.y > this.game.canvas.height) {
            this.game.levelManager.resetLevel();
        }

        this.checkCollisions();
    }

    checkCollisions() {
        this.grounded = false;
        const obstacles = this.game.levelManager.entities;

        for (const obstacle of obstacles) {
            if (obstacle.type === 'goal') {
                if (Physics.checkCollision(this, obstacle)) {
                    console.log('Level Complete!');
                    this.game.levelManager.nextLevel();
                }
                continue;
            }

            if (obstacle.type === 'trap') {
                if (Physics.checkCollision(this, obstacle)) {
                    console.log('Dead!');
                    this.game.levelManager.resetLevel();
                }
                continue;
            }

            // Fake blocks: Check if we are colliding, but don't resolve collision (fall through)
            if (obstacle.type === 'fake') {
                // Maybe play a sound or visual cue later?
                continue;
            }

            const side = Physics.resolveCollision(this, obstacle);
            if (side) {
                if (obstacle.type === 'invisible') obstacle.revealed = true;

                if (side === 'top') {
                    this.grounded = true;
                }
            }
        }
    }

    render(ctx) {
        // Render Dog Emoji
        ctx.fillStyle = '#fff';
        ctx.font = `${this.width}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Adjust x/y because text draws from baseline/center
        ctx.fillText('🐶', this.x + this.width / 2, this.y + this.height / 2 + 2);
    }
}
