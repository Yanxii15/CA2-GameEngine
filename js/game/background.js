import GameObject from '../engine/gameobject.js';
import { Images } from '../engine/resources.js';

// Two doodle layers sliding past at different speeds to fake depth behind the level.
class Background extends GameObject {
    constructor() {
        super(0, 0);
        this.layers = [
            { image: Images.bgFar, factor: 0.2, alpha: 1 },
            { image: Images.bgNear, factor: 0.5, alpha: 0.5 }
        ];
    }

    draw(ctx) {
        const camera = this.game.camera;
        const canvas = this.game.canvas;

        for (const layer of this.layers) {
            const image = layer.image;
            if (!image || !image.complete || !image.naturalWidth) {
                continue;
            }

            // keep the artwork's aspect ratio while filling the canvas height
            const height = canvas.height;
            const width = image.naturalWidth * (height / image.naturalHeight);
            // how far this layer has slid, wrapped back to a single tile
            const offset = (camera.x * layer.factor) % width;

            ctx.save();
            ctx.globalAlpha = layer.alpha;
            for (let x = camera.x - offset; x < camera.x + canvas.width; x += width) {
                ctx.drawImage(image, x, camera.y, width, height);
            }
            ctx.restore();
        }
    }
}

export default Background;
