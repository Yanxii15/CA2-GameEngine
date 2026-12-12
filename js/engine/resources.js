const BASE = './resources/images/notebook_art/';

// Loads a list of frames in order, for the Animation component to cycle through.
function loadFrames(names) {
  return names.map((name) => {
    const image = new Image();
    image.src = BASE + name;
    return image;
  });
}

// Single images used as-is.
const Images = {
  platform: new Image(),
  bgFar: new Image(),
  bgNear: new Image()
};

// Frame lists, one entry per animation.
const Animations = {
  playerIdle: loadFrames(['player_idle_0.png', 'player_idle_1.png']),
  playerRun: loadFrames(['player_run_0.png', 'player_run_1.png', 'player_run_2.png', 'player_run_3.png']),
  playerJump: loadFrames(['player_jump.png']),
  enemyWalk: loadFrames(['enemy_walk_0.png', 'enemy_walk_1.png', 'enemy_walk_2.png', 'enemy_walk_3.png']),
  coinSpin: loadFrames(['coin_0.png', 'coin_1.png', 'coin_2.png', 'coin_3.png'])
};

const AudioFiles = {
  jump: './resources/audio/jump.mp3',
  collect: './resources/audio/collect.mp3'
};

Images.platform.src = BASE + 'platform_tile.png';
Images.bgFar.src = BASE + 'bg_far_doodles.png';
Images.bgNear.src = BASE + 'bg_near_doodles.png';

export { Images, Animations, AudioFiles };
