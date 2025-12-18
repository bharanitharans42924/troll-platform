export class Goal {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = 'goal';
    }

    update(dt) { }

    render(ctx) {
        // Render Dog House Emoji
        ctx.fillStyle = '#fff';
        // Render Dog House (Geometric)
        ctx.fillStyle = '#b5651d'; // Brown body
        ctx.fillRect(this.x + 5, this.y + 15, this.width - 10, this.height - 15);

        // Roof
        ctx.fillStyle = '#8b0000'; // Dark red roof
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + 15);
        ctx.lineTo(this.x + this.width / 2, this.y);
        ctx.lineTo(this.x + this.width, this.y + 15);
        ctx.closePath();
        ctx.fill();

        // Door
        ctx.fillStyle = '#000';
        ctx.fillRect(this.x + 12, this.y + 25, 16, 15);
    }
}
