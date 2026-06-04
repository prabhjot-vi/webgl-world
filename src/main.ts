import { Game } from "./game";

const game = new Game();

function run() {
  game.gl.clearColor(0.2, 0.5, 0.4, 1);
  game.gl.clear(game.gl.COLOR_BUFFER_BIT);

  requestAnimationFrame(run);
}
run();