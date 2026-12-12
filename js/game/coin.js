import Doodle from './doodle.js';
import Animator from '../engine/Animator.js';
import Animation from '../engine/Animation.js';
import Physics from '../engine/physics.js';
import { Animations } from '../engine/resources.js';

// Pickup worth 10 points.
class Coin extends Doodle {
    constructor(x, y, width, height, color, image) {
        super(x, y);
        this.animator = new Animator(color, width, height, Animations.coinSpin[0]);
        this.addComponent(this.animator);
        this.animator.addAnimation('spin', new Animation(color, width, height, Animations.coinSpin, 8));
        this.animator.setAnimation('spin');
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
    }
}

export default Coin;