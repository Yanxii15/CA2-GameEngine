import GameObject from '../engine/gameobject.js';
import Physics from '../engine/physics.js';
import HorizontalRenderer from '../engine/horizontalTileRenderer.js';
import { Images } from '../engine/resources.js';

class Platform extends Doodle {
    constructor(x, y, width, height, color, image) {
        super(x, y, width, height);
        this.addComponent(new HorizontalRenderer(color, width, height, Images.platform));
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }));
        this.width = width;
        this.height = height;
    }
}

export default Platform;