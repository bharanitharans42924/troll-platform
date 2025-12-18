export class Physics {
    static checkCollision(rect1, rect2) {
        const collision = (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
        if (rect2.type === 'goal' && collision) {
            console.log('Collision with Goal detected!', rect1, rect2);
        }
        return collision;
    }

    static resolveCollision(entity, obstacle) {
        if (!this.checkCollision(entity, obstacle)) return null;

        const dx = (entity.x + entity.width / 2) - (obstacle.x + obstacle.width / 2);
        const dy = (entity.y + entity.height / 2) - (obstacle.y + obstacle.height / 2);
        const width = (entity.width + obstacle.width) / 2;
        const height = (entity.height + obstacle.height) / 2;
        const crossWidth = width * dy;
        const crossHeight = height * dx;

        let collisionSide = null;

        if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
            if (crossWidth > crossHeight) {
                if (crossWidth > -crossHeight) {
                    collisionSide = 'bottom';
                    entity.y = obstacle.y + obstacle.height;
                    entity.vy = 0;
                } else {
                    collisionSide = 'left';
                    entity.x = obstacle.x - entity.width;
                    entity.vx = 0;
                }
            } else {
                if (crossWidth > -crossHeight) {
                    collisionSide = 'right';
                    entity.x = obstacle.x + obstacle.width;
                    entity.vx = 0;
                } else {
                    collisionSide = 'top';
                    entity.y = obstacle.y - entity.height;
                    entity.vy = 0;
                }
            }
        }
        return collisionSide;
    }
}
