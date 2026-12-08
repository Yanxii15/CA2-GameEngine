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
        this.playerUI.setText(`Lives: ${this.player.lives}`);
        this.playerUI.setText(` Distance: ${Math.floor(this.player.x / 100)}`);
        this.playerUI.setText(` Score: ${this.player.score}`);
    }
}

export default PlayerUI;