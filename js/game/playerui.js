import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import UI from '../engine/ui.js';
//import Level from './level.js';

class PlayerUI extends GameObject {
    constructor(player) {
        super(0, 0);
        this.player = player;
        this.playerUI = new UI('', 20, 20, '24px Arial', '#264096');
        this.addComponent(this.playerUI);
    }

    update(deltaTime) {
        // Update the UI based on the player's state
        this.game.gameObjects.find((obj) => obj instanceof Player);
        this.playerUI.setText(`Lives: ${this.player.lives} Distance: ${Math.floor(this.player.x / 100)}`);
    }
}

export default PlayerUI;