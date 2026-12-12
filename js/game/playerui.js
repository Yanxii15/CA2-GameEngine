import GameObject from '../engine/gameobject.js';
import UI from '../engine/ui.js';

// The HUD line, and the game over message that replaces it.
class PlayerUI extends GameObject {
    constructor(player) {
        super(0, 0);
        this.player = player;
        this.playerUI = new UI('', 20, 20, '32px "Patrick Hand", cursive', '#264096');
        this.addComponent(this.playerUI);
    }

    update(deltaTime) {
        this.playerUI.text = `Lives: ${this.player.lives} | Score: ${this.player.score} | Distance: ${Math.floor(this.player.distance)}`;
    }

    gameOver() {
        this.playerUI.text = `Game Over! Score: ${this.player.score} | Distance: ${this.player.distance} | Press R to restart`;
        this.playerUI.textAlign = 'center';
        this.playerUI.x = this.player.game.canvas.width / 2;
        this.playerUI.y = this.player.game.canvas.height / 2;
    }

}

export default PlayerUI;