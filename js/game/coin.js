import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import Physics from '../engine/physics.js';
import {Images} from '../engine/resources.js';

class Coin extends Doodle {
    constructor(x, y, width, height, color, image) {
        super(x, y, width, height);
        this.addComponent(new Renderer(color, width, height, Images.collectible));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
        this.height = height;
    }
}

export default Coin;