import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';

// Base for anything that gets drawn onto the page rather than just appearing.
// Holds a 0->1 progress value and clips its own drawing to that fraction of its width.
class Doodle extends GameObject {
    constructor(x, y, drawDuration = 1.2) {
        super(x, y);
        this.drawProgress = 0;
        this.drawDuration = drawDuration;
    }

    isDrawn() {
        return this.drawProgress >= 1;
    }

    // the pen only starts once I've scrolled into view, so nothing animates off screen
    isOnScreen() {
        if (!this.game) {
            return false;
        }
        const camera = this.game.camera;
        const bounds = this.getBounds();
        return this.x < camera.x + this.game.canvas.width && this.x + bounds.width > camera.x;
    }

    getBounds() {
        const renderer = this.getComponent(Renderer);
        return renderer
            ? { width: renderer.width, height: renderer.height }
            : { width: this.width || 0, height: 0 };
    }

    update(deltaTime) {
        if (this.drawProgress < 1 && this.isOnScreen()) {
            this.drawProgress = Math.min(1, this.drawProgress + deltaTime / this.drawDuration);
        }
        super.update(deltaTime);
    }

    draw(ctx) {
        if (this.drawProgress <= 0) {
            return;
        }
        if (this.isDrawn()) {
            super.draw(ctx);
            return;
        }

        const bounds = this.getBounds();
        const revealed = bounds.width * this.drawProgress;

        ctx.save();
        ctx.beginPath();
        ctx.rect(this.x, this.y, revealed, bounds.height);
        ctx.clip();
        super.draw(ctx);
        ctx.restore();

        this.drawPenTip(ctx, this.x + revealed, bounds.height);
    }

    // the wet ink at the edge, then the pen itself leaning off to the upper right
    drawPenTip(ctx, edgeX, height) {
        const bottom = this.y + height;
        ctx.save();
        ctx.strokeStyle = '#1f3470';
        ctx.lineCap = 'round';

        // the stroke still being laid down
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(edgeX - 3, this.y - 6);
        ctx.lineTo(edgeX + 4, bottom + 4);
        ctx.stroke();

        // the pen body, so it reads as something drawing rather than a stray line
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(edgeX + 2, this.y - 8);
        ctx.lineTo(edgeX + 30, this.y - 54);
        ctx.stroke();

        // nib
        ctx.fillStyle = '#1f3470';
        ctx.beginPath();
        ctx.arc(edgeX + 1, this.y - 7, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

export default Doodle;
