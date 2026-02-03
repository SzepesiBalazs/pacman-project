import Grid from "./Grid.js";
import Pacman from "./Pacman.js";

export default class Game {
  constructor() {
    this.grid = new Grid(10, 10);
    this.grid.generateGrid();

    const startX = Math.floor(this.grid.width / 2);
    const startY = Math.floor(this.grid.height / 2);
    this.pacman = new Pacman(startX, startY);

    this.setupControls();
  }

  setupControls() {
    document.addEventListener("keydown", (e) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
          this.pacman.changeDirection("UP");
          break;
        case "ArrowDown":
        case "s":
          this.pacman.changeDirection("DOWN");
          break;
        case "ArrowLeft":
        case "a":
          this.pacman.changeDirection("LEFT");
          break;
        case "ArrowRight":
        case "d":
          this.pacman.changeDirection("RIGHT");
          break;
      }
    });
  }
}
