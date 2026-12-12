import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';

// Base for anything that gets drawn onto the page rather than just appearing.
// Holds a 0->1 progress value and clips its own drawing to that fraction of its width.
class Doodle extends GameObject {
    constructor(x, y, drawDuration = 0.4) {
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

    // the nib itself, leaning the way a right hand would hold it
    drawPenTip(ctx, edgeX, height) {
        ctx.save();
        ctx.strokeStyle = '#1f3470';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(edgeX - 2, this.y - 5);
        ctx.lineTo(edgeX + 3, this.y + height + 3);
        ctx.stroke();
        ctx.restore();
    }
}

export default Doodle;
