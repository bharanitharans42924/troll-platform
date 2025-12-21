import { Block } from './entities/Block.js';
import { Player } from './entities/Player.js';
import { Goal } from './entities/Goal.js';
import { Trap } from './entities/Trap.js';

export class LevelManager {
    constructor(game) {
        this.game = game;
        this.entities = [];
        this.player = null;
        this.currentLevel = 1;
        this.totalLevels = 15;
        this.transitioning = false;
        this.loadLevel(this.currentLevel);
    }

    nextLevel() {
        if (this.transitioning) return;
        this.transitioning = true;

        this.game.state.showMessage(`Level ${this.currentLevel} Completed!`, "Get ready for the next troll...", 2000, () => {
            this.transitioning = false;
            this.currentLevel++;
            if (this.currentLevel > this.totalLevels) {
                this.currentLevel = 1;
                this.game.state.showMessage("YOU FINISHED THE GAME!", "Total Deaths: " + this.game.state.deaths, 5000);
            }
            this.game.state.setLevel(this.currentLevel);
            this.loadLevel(this.currentLevel);
        });
    }

    resetLevel() {
        this.game.state.addDeath();
        this.loadLevel(this.currentLevel);
    }


    loadLevel(levelIndex) {
        this.entities = [];
        this.game.input.keys = {}; // Reset input on level load to prevent sticky keys

        if (levelIndex === 1) this.loadLevel1();
        else if (levelIndex === 2) this.loadLevel4();
        else if (levelIndex === 3) this.loadLevel8();
        else if (levelIndex === 4) this.loadLevel7();
        else if (levelIndex === 5) this.loadLevel2();
        else if (levelIndex === 6) this.loadLevel5();
        else if (levelIndex === 7) this.loadLevel3();
        else if (levelIndex === 8) this.loadLevel6();
        else if (levelIndex === 9) this.loadLevel9();
        else if (levelIndex === 10) this.loadLevel10();
        else if (levelIndex === 11) this.loadLevel11();
        else if (levelIndex === 12) this.loadLevel12();
        else if (levelIndex === 13) this.loadLevel13();
        else if (levelIndex === 14) this.loadLevel14();
        else if (levelIndex === 15) this.loadLevel15();
    }

    loadLevel1() {
        // Level 1: "The Gap" (Kept same)
        // Looks like a simple jump, but the landing platform is fake.

        // Start Floor
        for (let i = 0; i < 5; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // The "Trap" - Fake blocks that look real
        for (let i = 5; i < 8; i++) this.entities.push(new Block(i * 40, 500, 40, 40, 'fake'));

        // Real landing far away
        for (let i = 8; i < 15; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Spikes below the fake blocks
        this.entities.push(new Trap(200, 560, 120, 30));

        // Goal
        this.entities.push(new Goal(500, 460, 40, 40));

        // Player
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel2() {
        // Was Level 7: "Don't Jump"
        // Low ceiling with spikes
        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Ceiling spikes
        for (let i = 5; i < 15; i++) {
            this.entities.push(new Trap(i * 40, 400, 40, 40));
        }

        // Troll: A "safe" looking gap in the spikes that drops a block on you
        // Leaving a gap at i=10
        // No spike at 400, 400

        // Trap trigger
        let fallingBlock = new Trap(400, 200, 40, 40, 'spike'); // Hidden high up
        fallingBlock.vy = 0;
        fallingBlock.triggered = false;
        fallingBlock.update = (dt) => {
            if (!fallingBlock.triggered && this.player.x > 380 && this.player.x < 420) {
                fallingBlock.triggered = true;
                fallingBlock.vy = 500;
            }
            if (fallingBlock.triggered) {
                fallingBlock.y += fallingBlock.vy * dt;
            }
        };
        this.entities.push(fallingBlock);

        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel3() {
        // Level 3: "The Drop" (Kept same-ish)
        // Floor looks real but parts of it are fake or spikes.

        // Start
        this.entities.push(new Block(0, 500, 120, 40));

        // Middle section - looks safe but middle is fake
        this.entities.push(new Block(120, 500, 120, 40));
        this.entities.push(new Block(240, 500, 120, 40, 'fake')); // Trap!
        this.entities.push(new Block(360, 500, 120, 40));

        // Spikes under the fake block
        this.entities.push(new Trap(260, 560, 80, 40));

        // A ceiling spike that you might hit if you jump too high over the fake block
        this.entities.push(new Trap(240, 320, 120, 30));

        // End
        this.entities.push(new Block(480, 500, 120, 40));

        this.entities.push(new Goal(550, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel4() {
        // Level 4: "Moving Hazard"
        // A simple path but with a moving spike
        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Walls
        this.entities.push(new Block(0, 460, 40, 40));
        this.entities.push(new Block(760, 460, 40, 40));

        // Moving Spike
        let movingSpike = new Trap(300, 460, 40, 40, 'spike');
        movingSpike.startX = 300;
        movingSpike.endX = 500;
        movingSpike.speed = 150;
        movingSpike.direction = 1;
        movingSpike.update = (dt) => {
            movingSpike.x += movingSpike.speed * movingSpike.direction * dt;
            if (movingSpike.x > movingSpike.endX) {
                movingSpike.x = movingSpike.endX;
                movingSpike.direction = -1;
            } else if (movingSpike.x < movingSpike.startX) {
                movingSpike.x = movingSpike.startX;
                movingSpike.direction = 1;
            }
        };
        this.entities.push(movingSpike);

        // Fake safe blocks above spikes
        this.entities.push(new Block(300, 350, 120, 20, 'fake'));

        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel5() {
        // Was Level 6: "Invisible Maze"
        // Floor is real
        for (let i = 0; i < 5; i++) this.entities.push(new Block(i * 40, 500, 40, 40));
        for (let i = 15; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Gap
        // Invisible platforms in the air
        this.entities.push(new Block(250, 400, 40, 40, 'invisible'));
        this.entities.push(new Block(350, 300, 40, 40, 'invisible'));
        this.entities.push(new Block(450, 400, 40, 40, 'invisible'));

        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel6() {
        // Was Level 2: "Trust Issues"
        // A huge gap that looks impossible, but has invisible blocks.

        // Start
        for (let i = 0; i < 3; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Invisible Bridge
        for (let i = 3; i < 12; i++) {
            // Leave some gaps even in the invisible bridge for extra troll
            if (i !== 7) {
                this.entities.push(new Block(i * 40, 500, 40, 40, 'invisible'));
            }
        }

        // Decoy platform high up to lure player to jump and miss the invisible bridge (or hit a ceiling trap)
        this.entities.push(new Block(250, 350, 100, 20));

        // End
        for (let i = 12; i < 15; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Spikes at bottom
        this.entities.push(new Trap(0, 580, 800, 20));

        this.entities.push(new Goal(500, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel7() {
        // Was Level 5: "The Fake Goal"
        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Fake Goal (Green block that kills you)
        let fakeGoal = new Trap(400, 460, 40, 40);
        fakeGoal.render = (ctx) => {
            // Render Geometric House (Fake)
            ctx.fillStyle = '#b5651d';
            ctx.fillRect(fakeGoal.x + 5, fakeGoal.y + 15, fakeGoal.width - 10, fakeGoal.height - 15);

            ctx.fillStyle = '#8b0000';
            ctx.beginPath();
            ctx.moveTo(fakeGoal.x, fakeGoal.y + 15);
            ctx.lineTo(fakeGoal.x + fakeGoal.width / 2, fakeGoal.y);
            ctx.lineTo(fakeGoal.x + fakeGoal.width, fakeGoal.y + 15);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#000';
            ctx.fillRect(fakeGoal.x + 12, fakeGoal.y + 25, 16, 15);
        };
        this.entities.push(fakeGoal);

        // Real Goal hidden
        let realGoal = new Goal(700, 460, 40, 40);
        this.entities.push(realGoal);

        this.player = new Player(this.game, 50, 400);
    }

    loadLevel8() {
        // Level 8: Reverse Psychology
        // A text says "Go Right", but goal is Left.

        for (let i = -5; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Fake Goal Right
        let fakeGoal = new Trap(700, 460, 40, 40);
        fakeGoal.render = (ctx) => {
            // Render Geometric House (Fake)
            ctx.fillStyle = '#b5651d';
            ctx.fillRect(fakeGoal.x + 5, fakeGoal.y + 15, fakeGoal.width - 10, fakeGoal.height - 15);

            ctx.fillStyle = '#8b0000';
            ctx.beginPath();
            ctx.moveTo(fakeGoal.x, fakeGoal.y + 15);
            ctx.lineTo(fakeGoal.x + fakeGoal.width / 2, fakeGoal.y);
            ctx.lineTo(fakeGoal.x + fakeGoal.width, fakeGoal.y + 15);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#000';
            ctx.fillRect(fakeGoal.x + 12, fakeGoal.y + 25, 16, 15);
        };
        this.entities.push(fakeGoal);

        // Blocking wall right before fake goal? No, make it look easy to go right.

        // Real Goal Left
        this.entities.push(new Goal(20, 460, 40, 40));

        // Fake Wall blocking the left path visually but permeable
        // Just a block render with no collision in Physics... wait Physics logic is simple AABB.
        // We'll make a fake wall that is type 'fake' but remove it from collision checks if we can?
        // Actually, 'fake' blocks in this engine usually fall through?
        // Let's check Physics.js... 'fake' usually means it looks real but isn't solid or is trap?
        // Standard 'fake' blocks in Level 1 seem to just be non-solid or traps?
        // Physics likely ignores them or treats them as sensors.
        // Let's just add a big fake wall to the left.

        let fakeWall = new Block(100, 300, 40, 200, 'fake');
        fakeWall.render = (ctx) => {
            ctx.fillStyle = '#000'; // Looks like a solid wall
            ctx.fillRect(fakeWall.x, fakeWall.y, fakeWall.width, fakeWall.height);
        };
        this.entities.push(fakeWall);

        this.player = new Player(this.game, 300, 400);
    }

    loadLevel9() {
        // Level 9: Precision
        // Tiny blocks
        for (let i = 0; i < 3; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        this.entities.push(new Block(200, 500, 10, 40)); // Tiny landing
        this.entities.push(new Block(300, 450, 10, 40));
        this.entities.push(new Block(400, 400, 10, 40));

        this.entities.push(new Block(600, 500, 100, 40));
        this.entities.push(new Goal(650, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel10() {
        // Level 10: The Final Troll
        // Everything appears safe.
        // Goal moves away? Or floor collapses under goal.

        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));

        // Trap right before goal
        this.entities.push(new Block(660, 500, 60, 40, 'fake')); // Wider fake pit
        this.entities.push(new Trap(660, 560, 60, 40));

        // Invisible block to jump over the fake one
        this.entities.push(new Block(660, 350, 60, 10, 'invisible'));

        let goal = new Goal(720, 460, 40, 40);

        // Troll: Goal moves away when you get close
        goal.initialX = 720;
        goal.trolled = false;
        goal.update = (dt) => {
            if (!goal.trolled && Math.abs(this.player.x - goal.x) < 80) {
                goal.trolled = true;
            }
            if (goal.trolled && goal.x < 760) {
                goal.x += 100 * dt; // Run away!
            }
        };

        this.entities.push(goal);
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel11() {
        // Level 11: Confusion (Controls swap processed in Player.js)
        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));
        this.entities.push(new Block(300, 400, 100, 20));
        this.entities.push(new Block(500, 300, 100, 20));
        this.entities.push(new Trap(400, 500, 40, 40));
        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel12() {
        // Level 12: Heavy Boots
        this.entities.push(new Block(0, 500, 200, 40));
        this.entities.push(new Block(250, 500, 40, 40));
        this.entities.push(new Block(350, 450, 40, 40));
        this.entities.push(new Block(450, 500, 40, 40));
        this.entities.push(new Block(600, 500, 200, 40));
        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel13() {
        // Level 13: The Wind
        for (let i = 0; i < 20; i++) this.entities.push(new Block(i * 40, 500, 40, 40));
        this.entities.push(new Trap(300, 500, 200, 40, 'spike'));
        this.entities.push(new Block(350, 400, 40, 40));
        this.entities.push(new Block(450, 400, 40, 40));
        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel14() {
        // Level 14: Panic
        for (let i = 0; i < 30; i++) this.entities.push(new Block(i * 40, 500, 40, 40));
        this.entities.push(new Trap(200, 500, 40, 40));
        this.entities.push(new Trap(400, 500, 40, 40));
        this.entities.push(new Trap(600, 500, 40, 40));
        this.entities.push(new Goal(700, 460, 40, 40));
        this.player = new Player(this.game, 50, 400);
    }

    loadLevel15() {
        // Level 15: The End
        for (let i = 0; i < 3; i++) this.entities.push(new Block(100 + i * 40, 200, 40, 40));
        for (let i = 1; i < 4; i++) this.entities.push(new Block(140, 200 + i * 40, 40, 40));
        this.entities.push(new Block(300, 350, 40, 40));
        this.entities.push(new Block(380, 350, 40, 40));
        this.entities.push(new Block(340, 350, 40, 40, 'invisible'));
        for (let i = 0; i < 3; i++) this.entities.push(new Block(500, 300 + i * 40, 40, 40));
        this.entities.push(new Trap(0, 580, 800, 20));
        this.entities.push(new Goal(750, 250, 40, 40));
        this.player = new Player(this.game, 50, 150);
    }

    update(dt) {
        this.entities.forEach(entity => entity.update(dt));
        if (this.player) this.player.update(dt);
    }

    render(ctx) {
        this.entities.forEach(entity => entity.render(ctx));
        if (this.player) this.player.render(ctx);
    }
}
