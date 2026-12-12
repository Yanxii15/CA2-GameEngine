import Doodle from './doodle.js';
import Renderer from '../engine/renderer.js';
import Physics from '../engine/physics.js';
import {Images} from '../engine/resources.js';

// Pickup worth 10 points.
class Coin extends Doodle {
    constructor(x, y, width, height, color, image) {
        super(x, y);
        this.addComponent(new Renderer(color, width, height, Images.collectible));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
    }
}

export default Coin;