import Game from '../engine/game.js';
import GameObject from '../engine/gameobject.js';
import UI from '../engine/ui.js';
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
        // difficulty eases from these toward the limits above, and stops there
        this.rampDistance = 150;
        this.minEnemyChance = 0.1;
        this.maxEnemyChance = 0.45;
        this.minEnemySpeed = 70;
        this.maxEnemySpeed = 160;
        this.isGameOver = false;
        this.isStarted = false;

        // title card, dropped from the world as soon as Enter is pressed
        this.startUI = new GameObject(0, 0);
        this.startUI.addComponent(new UI('Notebook Runner', this.canvas.width / 2, this.canvas.height / 2 - 60,
            '64px "Patrick Hand", cursive', '#264096', 'center'));
        this.startUI.addComponent(new UI('Press Enter to start', this.canvas.width / 2, this.canvas.height / 2 + 20,
            '36px "Patrick Hand", cursive', '#264096', 'center'));
        this.startUI.addComponent(new UI('Arrow keys to run and jump', this.canvas.width / 2, this.canvas.height / 2 + 70,
            '24px "Patrick Hand", cursive', '#6b7280', 'center'));
        this.addGameObject(this.startUI);

        // the player stops updating once it's game over, so restart has to listen from here
        window.addEventListener('keydown', (event) => {
            if (!this.isStarted && event.code === 'Enter') {
                this.isStarted = true;
                this.removeGameObject(this.startUI);
            }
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

    // 0 at the start, 1 once I've run rampDistance; never goes past 1
    getDifficulty() {
        return Math.min(1, this.player.distance / this.rampDistance);
    }

    randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    generateChunk() {
        const difficulty = this.getDifficulty();
        // these only ever interpolate up to the jump-derived limits, so they stay clearable
        const stepUp = this.maxStepUp * difficulty;
        const gapCeiling = this.minGap + (this.maxGap - this.minGap) * difficulty;
        const widthFloor = this.minWidth + (this.maxWidth - this.minWidth) * 0.5 * (1 - difficulty);
        const enemyChance = this.minEnemyChance + (this.maxEnemyChance - this.minEnemyChance) * difficulty;
        const enemySpeed = this.minEnemySpeed + (this.maxEnemySpeed - this.minEnemySpeed) * difficulty;

        for (let i = 0; i < 5; i++) {
            let Y = this.randomBetween(this.worldsEndY - stepUp, this.lowestY);
            let gap = this.randomBetween(this.minGap, gapCeiling);
            let width = this.randomBetween(widthFloor, this.maxWidth);
            if (Y < this.highestY) {
                Y = this.highestY;
            }
            const platform = new Platform(this.worldsEndX + gap, Y, width, 40, 'green');
            this.addGameObject(platform);
            if (Math.random() < enemyChance) {
                const enemySize = 56;
                const enemy = new Enemy(platform.x + platform.width / 2 - enemySize / 2, platform.y - enemySize,
                    enemySize, enemySize, 'red', null, enemySpeed, 1, platform.x, platform.x + platform.width);
                this.addGameObject(enemy);
            }
            if (Math.random() < 0.5) {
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