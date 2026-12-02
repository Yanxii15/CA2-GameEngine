import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import Physics from '../engine/physics.js';

class Platform extends GameObject {
    constructor(x, y, width, height, color, image) {
        super(x, y);
        this.addComponent(new Renderer(color, width, height, image));
    }

    const physics = this.getComponent(Physics);

}

export default Platform;