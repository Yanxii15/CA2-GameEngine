import GameObject from '../engine/gameobject.js';
import Renderer from '../engine/renderer.js';
import Physics from '../engine/physics.js';

class Enemy extends GameObject {
    constructor(x, y, width, height, color, image, speed, direction, minX, maxX) {
        super(x, y);
        this.addComponent(new Renderer(color, width, height, Images.enemy));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
        this.speed = speed;
        this.direction = direction;
        this.minX = minX;
        this.maxX = maxX;
    }
}

export default Enemy;