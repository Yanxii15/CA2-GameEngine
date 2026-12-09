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

    gameOver() {
        this.playerUI.text = `Game Over! Final Score: ${this.player.score} | Distance: ${Math.floor(this.player.distance)}`;
        this.playerUI.x = this.player.game.canvas.width / 2 - 150;
        this.playerUI.y = this.player.game.canvas.height / 2;
        this.playerUI.text = `Press R to Restart`;
    }

}

export default PlayerUI;