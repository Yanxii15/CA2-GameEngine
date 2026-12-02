import Game from '../engine/game.js';
import Player from './player.js';
import Confiner from '../engine/confiner.js';
import Platform from './platform.js';

class Level extends Game {
    constructor(canvasName) {
        super(canvasName);
        this.player = new Player(0, 0);
        this.platform = new Platform('green', -20, 40, null);
        this.camera.target = this.player;
    }
}

export default Level;