//to draw all objects into exsistence
class Doodle extends GameObject {
    constructor(x, y, width, height) {
        super(x, y);
        this.width = width;
        this.height = height;
        this.drawTime = 0.4;
        this.drawProgress = 0;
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