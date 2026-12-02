import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import Input from '../engine/input.js';
import Physics from '../engine/physics.js';
import Images from '../engine/images.js';

class Player extends GameObject {
    constructor(x, y) {
        super(x, y);
        this.addComponent(new Renderer('blue', 32, 48, Images.player));
        this.addComponent(new Input());
        this.addComponent(new Physics({ x: 0, y: 0 },{ x: 0, y: 0 }));
    }

    update(deltaTime) {
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);

        // Handle player movement based on input
        if (input.isKeyDown('ArrowLeft')) {
            physics.velocity.x = -200; // Move left
        } else if (input.isKeyDown('ArrowRight')) {
            physics.velocity.x = 200; // Move right
        } else {
            physics.velocity.x = 0; // Stop horizontal movement
        }
        
        super.update(deltaTime);
    }
}

export default Player;