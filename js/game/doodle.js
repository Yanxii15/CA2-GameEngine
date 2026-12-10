//to draw all objects into exsistence
class Doodle extends GameObject {
    constructor(x, y, width, height) {
        super(x, y);
        this.width = width;
        this.height = height;
        this.drawTime = 0.4;
        this.drawProgress = 0;
    }

    draw(ctx) {
        if (this.drawProgress < this.drawTime) {
            const progress = this.drawProgress / this.drawTime;
            const drawHeight = this.height * progress;
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x, this.y + (this.height - drawHeight), this.width, drawHeight);
            ctx.clip();
            super.draw(ctx);
            ctx.restore();
        } else {
            super.draw(ctx);
        }
    }

    update(deltaTime) {
        this.drawProgress += deltaTime;
        if (this.drawProgress >= this.drawTime) {
            this.drawProgress = this.drawTime;
        }
        super.update(deltaTime);
    }

    isDrawn() {
        return this.drawProgress >= this.drawTime;
    }

}

export default Doodle;