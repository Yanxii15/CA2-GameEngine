import GameObject from '../engine/gameobject.js';
import Animator from '../engine/Animator.js';
import Animation from '../engine/Animation.js';
import Input from '../engine/input.js';
import Physics from '../engine/physics.js';
import Platform from './platform.js';
import Enemy from './enemy.js';
import Coin from './coin.js';
import { Animations } from '../engine/resources.js';

// The player: runs, jumps, loses lives and keeps the score.
class Player extends GameObject {
    constructor(x, y) {
        super(x, y);
        this.renderer = new Animator('blue', 48, 72, Animations.playerIdle[0]);
        // component first: Animator copies its gameObject onto each animation as it's added
        this.addComponent(this.renderer);
        this.renderer.addAnimation('idle', new Animation('blue', 48, 72, Animations.playerIdle, 4));
        this.renderer.addAnimation('run', new Animation('blue', 48, 72, Animations.playerRun, 10));
        this.renderer.addAnimation('jump', new Animation('blue', 48, 72, Animations.playerJump, 1));
        this.renderer.setAnimation('idle');
        this.direction = 1;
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
        this.invincibleTime = 1.5;
        this.invincibleTimer = 0;
        this.distance = 0;
    }

    update(deltaTime) {
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);

        // distance is a high-water mark, walking back shouldn't take it away
        this.distance = Math.max(this.distance, Math.floor(this.x / 100));

        if (this.invincibleTimer > 0) {
            this.invincibleTimer -= deltaTime;
        }

        // gravity and landing still run on the title screen, I just can't steer yet
        const canMove = this.game.isStarted !== false;

        if (canMove && input.isKeyDown('ArrowLeft')) {
            physics.velocity.x = -this.speed;
        } else if (canMove && input.isKeyDown('ArrowRight')) {
            physics.velocity.x = this.speed;
        } else {
            physics.velocity.x = 0;
        }

        if (canMove && input.isKeyDown('ArrowUp') && this.isOnPlatform) {
            this.startJump();
        }

        if (this.isJumping) {
            this.updateJump(deltaTime);
        }

        // land on anything I'm overlapping, and remember it as the respawn spot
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

        if (this.invincibleTimer <= 0) {
            const enemies = this.game.gameObjects.filter((obj) => obj instanceof Enemy);
            for (const enemy of enemies) {
            if (enemy.isDrawn() && physics.isColliding(enemy.getComponent(Physics))) {
                this.looseLife();
                break;
                }
            }
        }


        const coins = this.game.gameObjects.filter((obj) => obj instanceof Coin);
        for (const coin of coins) {
            if (physics.isColliding(coin.getComponent(Physics))) {
                this.score += 10;
                this.game.removeGameObject(coin);
            }
        }

        // face the way I'm running, and show the pose that matches what I'm doing
        if (physics.velocity.x < 0) {
            this.direction = -1;
        } else if (physics.velocity.x > 0) {
            this.direction = 1;
        }
        if (!this.isOnPlatform) {
            this.renderer.setAnimation('jump');
        } else if (physics.velocity.x !== 0) {
            this.renderer.setAnimation('run');
        } else {
            this.renderer.setAnimation('idle');
        }

        // fell off the bottom of the page
        if (this.y > this.game.canvas.height + 200) {
            this.looseLife();
        }

        super.update(deltaTime);
    }

    // flicker while I'm invincible
    draw(ctx) {
        if (this.invincibleTimer > 0 && Math.floor(this.invincibleTimer * 10) % 2 === 0) {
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
            this.respawn();
        }
    }

    respawn() {
        this.invincibleTimer = this.invincibleTime;
        this.x = this.safeX;
        this.y = this.safeY;
        const physics = this.getComponent(Physics);
        physics.velocity.x = 0;
        physics.velocity.y = 0;
    }

}

export default Player;