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
        this.worldsEndX = this.platform.x + this.platform.width = width;
        this.worldsEndY = this.platform.y;

        generateChunk(){

        };
    }

    update(deltaTime) {
        super.update(deltaTime);

    }

}

export default Level;