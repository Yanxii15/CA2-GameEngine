import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import Input from '../engine/input.js';
import Physics from '../engine/physics.js';
import Platform from './platform.js';
import Enemy from './enemy.js';
import Coin from './coin.js';
import {Images, AudioFiles} from '../engine/resources.js';

class Player extends GameObject {
    constructor(x, y) {
        super(x, y);
        this.renderer = new Renderer('blue', 48, 72, Images.player);
        this.addComponent(this.renderer);
        this.addComponent(new Input());
        this.addComponent(new Physics({ x: 0, y: 0 },{ x: 0, y: 0 },{ x: 0, y: 1200 }));
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpForce = 600;
        this.jumpTime = 1.0;
        this.jumpTimer = 0;
        this.speed = 300;
        this.lives = 3;
        this.safeX = 0;
        this.safeY = 0;
        this.score = 0;
        this.iframes = 0;
        this.iframesDuration = 1.0;
        this.distance = 0;
    }

    update(deltaTime) {
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);

        // distance is a high-water mark, walking back shouldn't take it away
        this.distance = Math.max(this.distance, Math.floor(this.x / 100));

        if (this.iframesDuration > 0) {
            this.iframesDuration -= deltaTime;
        }

        // Handle player movement based on input
        if (input.isKeyDown('ArrowLeft')) {
            physics.velocity.x = -this.speed; // Move left
        } else if (input.isKeyDown('ArrowRight')) {
            physics.velocity.x = this.speed; // Move right
        } else {
            physics.velocity.x = 0; // Stop horizontal movement
        }

        if (input.isKeyDown('ArrowUp') && this.isOnPlatform) {
            this.startJump();
        }

        if (this.isJumping) {
            this.updateJump(deltaTime);
        }

        this.isOnPlatform = false;
        const platforms = this.game.gameObjects.filter((obj) => obj instanceof Platform );
        for (const platform of platforms) {
        if (physics.isColliding(platform.getComponent(Physics))) {
            if (!this.isJumping) {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = platform.y - this.renderer.height;
                this.isOnPlatform = true;
                this.safeX = platform.x + 20;
                this.safeY = platform.y - this.renderer.height;
                }
            }
        }

        //collision with enemies
        if (this.iframesDuration <= 0) {
            const enemies = this.game.gameObjects.filter((obj) => obj instanceof Enemy);
            for (const enemy of enemies) {
            if (enemy.isDrawn() && physics.isColliding(enemy.getComponent(Physics))) {
                this.looseLife();
                break;
                }
            }
        }


        //collision with coins
        const coins = this.game.gameObjects.filter((obj) => obj instanceof Coin);
        for (const coin of coins) {
            if (physics.isColliding(coin.getComponent(Physics))) {
                this.score += 10; 
                this.game.removeGameObject(coin);
                //play sound
                //const coinSound = new Audio(AudioFiles.coin);
                //coinSound.play();
            }
        }

        //Death fall
        if (this.y > this.game.canvas.height + 200) {
            this.looseLife();
        }

        super.update(deltaTime);
    }

    // flicker while I'm invincible
    draw(ctx) {
        if (this.iframesDuration > 0 && Math.floor(this.iframesDuration * 10) % 2 === 0) {
            return;
        }
        super.draw(ctx);
    }

    startJump() {
        if (this.isOnPlatform) {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    };

    updateJump(deltaTime) {
        this.jumpTimer -= deltaTime;
            if (this.jumpTimer <= 0 || this.getComponent(Physics).velocity.y > 0) {
            this.isJumping = false;
        }
    };

    looseLife() {
        this.lives--;
        if (this.lives <= 0) {
            this.lives = 0;
        } else {
            //play sound
            //const loseLifeSound = new Audio(AudioFiles.loseLife);
            //loseLifeSound.play();
            this.respawn();
        }
    }

    respawn() {
        this.iframesDuration = 1.5;
        this.x = this.safeX;
        this.y = this.safeY;
        const physics = this.getComponent(Physics);
        physics.velocity.x = 0;
        physics.velocity.y = 0;
    }

}

export default Player;