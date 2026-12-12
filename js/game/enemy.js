import Doodle from './doodle.js';
import Animator from '../engine/Animator.js';
import Animation from '../engine/Animation.js';
import Physics from '../engine/physics.js';
import { Animations } from '../engine/resources.js';

// Patrols back and forth along the platform it spawned on.
class Enemy extends Doodle {
    constructor(x, y, width, height, color, image, speed, direction, minX, maxX) {
        super(x, y);
        this.animator = new Animator(color, width, height, Animations.enemyWalk[0]);
        this.addComponent(this.animator);
        this.animator.addAnimation('walk', new Animation(color, width, height, Animations.enemyWalk, 8));
        this.animator.setAnimation('walk');
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
        this.speed = speed;
        this.direction = direction;
        this.minX = minX;
        this.maxX = maxX;
    }

    update(deltaTime) {
        const physics = this.getComponent(Physics);

        // hold still until the pen has finished me
        if (!this.isDrawn()) {
            physics.velocity.x = 0;
            super.update(deltaTime);
            return;
        }

        physics.velocity.x = this.speed * this.direction;

        if (this.x <= this.minX) {
            this.direction = 1; // Move right
        } else if (this.x + this.width >= this.maxX) {
            this.direction = -1; // Move left
        }
        super.update(deltaTime);
    }
}

export default Enemy;