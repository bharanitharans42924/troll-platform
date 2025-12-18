export class Trap {
    constructor(x, y, width, height, type = 'spike') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = 'trap';
        this.subtype = type; // 'spike', 'hidden_spike', etc.
    }

    update(dt) { }

    render(ctx) {
        // Render Spikey Ball
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        const radius = Math.min(this.width, this.height) / 2 - 2;
        const spikes = 8;
        const outerRadius = radius + 2;
        const innerRadius = radius - 5;

        ctx.fillStyle = '#880000'; // Dark Red
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const angle = (Math.PI * i) / spikes;
            const r = i % 2 === 0 ? outerRadius : innerRadius;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        // Inner ball
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
        ctx.fill();
    }
}
