export class Block {
    constructor(x, y, width, height, type = 'normal') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = type;
    }

    update(dt) { }

    render(ctx) {
        if (this.type === 'invisible' && !this.revealed) return;

        if (this.type === 'fake') {
            ctx.fillStyle = '#888';
        } else if (this.type === 'invisible') {
            ctx.fillStyle = '#aaa';
        } else {
            ctx.fillStyle = '#888';
        }

        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
