import Game from '../engine/game.js';
import Player from './player.js';
//import Renderer from '../engine/renderer.js';
//import Confiner from '../engine/confiner.js';
import Platform from './platform.js';

class Level extends Game {
    constructor(canvasName) {
        super(canvasName);
        this.player = new Player(0, 0);
        this.platform = new Platform(0, this.canvas.height - 40, 2000, 40, 'green', null);
        this.camera.target = this.player;
        this.addGameObject(this.player);
        this.addGameObject(this.platform);
        this.worldsEndX = this.platform.x + this.platform.width;
        this.worldsEndY = this.platform.y;
        this.maxGap = 225;
        this.minGap = 60;
        this.maxWidth = 400;
        this.minWidth = 150;
        this.maxStepUp = 105;
        this.lowestY = this.canvas.height - 40;
        this.highestY = this.canvas.height - 300;
    }

    update(deltaTime) {
        super.update(deltaTime);
        if (this.camera.x + this.canvas.width * 2 > this.worldsEndX) {
            this.generateChunk();
        }
    }

    randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    generateChunk() {
        for (let i = 0; i < 5; i++) {
            let gap = this.randomBetween(this.minGap, this.maxGap);
            let width = this.randomBetween(this.minWidth, this.maxWidth);
            let Y = this.worldsEndY - (this.lowestY + this.maxStepUp);
            if (Y < this.lowestY) {
                Y = this.lowestY;
            } else {
                Y = this.randomBetween(this.worldsEndY - this.maxStepUp, this.lowestY);
            }
            const platform = new Platform(this.worldsEndX + gap, Y, width, 40, 'green');
            this.addGameObject(platform);
            this.worldsEndX = platform.x + platform.width;
            this.worldsEndY = platform.y;
        }
    }

}

console.log(this.gameObjects.length);
export default Level;