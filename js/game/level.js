import Game from '../engine/game.js';
import Player from './player.js';
import Confiner from '../engine/confiner.js';
import Platform from './platform.js';
import PlayerUI from './playerui.js';
import Enemy from './enemy.js';
import Coin from './coin.js';
import Background from './background.js';

// The level itself: owns the endless generator and the game over state.
class Level extends Game {
    constructor(canvasName) {
        super(canvasName);
        // every platform spawns inside this vertical band, start platform included
        this.lowestY = this.canvas.height - 60;
        this.highestY = this.canvas.height * 0.35;
        // added before anything else so it ends up behind the whole level
        this.addGameObject(new Background());
        this.player = new Player(0, 0);
        this.platform = new Platform(0, this.lowestY, this.canvas.width * 0.6, 40, 'green', null);
        this.camera.target = this.player;
        // side-scroller, so an infinitely wide confiner pins the camera's y to 0 and leaves x free
        this.camera.confiner = new Confiner(0, 0, Infinity, this.canvas.height);
        this.addGameObject(this.player);
        this.addGameObject(this.platform);
        this.playerUI = new PlayerUI(this.player);
        this.addGameObject(this.playerUI);
        this.worldsEndX = this.platform.x + this.platform.width;
        this.worldsEndY = this.platform.y;
        this.maxGap = 225;
        this.minGap = 60;
        this.maxWidth = 400;
        this.minWidth = 150;
        this.maxStepUp = 105;
        this.isGameOver = false;

        // the player stops updating once it's game over, so restart has to listen from here
        window.addEventListener('keydown', (event) => {
            if (this.isGameOver && event.code === 'KeyR') {
                window.location.reload();
            }
        });
    }

    update(deltaTime) {
        if (this.player.lives <= 0) {
            this.isGameOver = true;
            this.playerUI.gameOver();
            return;
        }

        super.update(deltaTime);
        if (this.camera.x + this.canvas.width * 2 > this.worldsEndX) {
            this.generateChunk();
        }

        // procedural generation was the feature I researched for this CA; the part I struggled
        // with was clearing objects away again once they're a screen behind me
        for (let i = 0; i < this.gameObjects.length; i++) {
            const obj = this.gameObjects[i];
            if (obj instanceof Platform || obj instanceof Enemy || obj instanceof Coin) {
                if (obj.x + obj.width < this.camera.x - this.canvas.width) {
                    this.removeGameObject(obj);
                }
            }
        }
    }

    randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    generateChunk() {
        for (let i = 0; i < 5; i++) {
            let Y = this.randomBetween(this.worldsEndY - this.maxStepUp, this.lowestY);
            let gap = this.randomBetween(this.minGap, this.maxGap);
            let width = this.randomBetween(this.minWidth, this.maxWidth);
            if (Y < this.highestY) {
                Y = this.highestY;
            }
            const platform = new Platform(this.worldsEndX + gap, Y, width, 40, 'green');
            this.addGameObject(platform);
            let enemyChance = Math.random();
            if (enemyChance < 0.3) {
                const enemySize = 56;
                const enemy = new Enemy(platform.x + platform.width / 2 - enemySize / 2, platform.y - enemySize,
                    enemySize, enemySize, 'red', null, 100, 1, platform.x, platform.x + platform.width);
                this.addGameObject(enemy);
            }
            let coinChance = Math.random();
            if (coinChance < 0.5) {
                const coinSize = 32;
                const coin = new Coin(platform.x + platform.width / 2 - coinSize / 2, platform.y - 70,
                    coinSize, coinSize, 'yellow', null);
                this.addGameObject(coin);
            }
            this.worldsEndX = platform.x + platform.width;
            this.worldsEndY = platform.y;
        }
    }
}

export default Level;