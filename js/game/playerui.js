import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
//import Player from './player.js';
//import Level from './level.js';

class PlayerUI extends GameObject {
    constructor(player) {
        super(0, 0);
        this.player = player;
        this.renderer = new Renderer('white', 200, 50);
        this.addComponent(this.renderer);
    }

    update(deltaTime) {
        // Update the UI based on the player's state
        this.game.gameObjects.find((obj) => obj instanceof Player);
        playerUI.setText(`Lives: ${this.player.lives} Distance: ${Math.floor(this.player.x / 100)}`);
    }
}

export default PlayerUI;