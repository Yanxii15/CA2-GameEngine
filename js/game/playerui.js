import GameObject from '../engine/gameobject.js';
import UI from '../engine/ui.js';

class PlayerUI extends GameObject {
    constructor(player) {
        super(0, 0);
        this.player = player;
        this.playerUI = new UI('', 20, 20, '24px Arial', '#264096');
        this.addComponent(this.playerUI);
    }

    update(deltaTime) {
        this.playerUI.text = `Lives: ${this.player.lives} | Score: ${this.player.score} | Distance: ${Math.floor(this.player.distance)}`;
    }
}

export default PlayerUI;