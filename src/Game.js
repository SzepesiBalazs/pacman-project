import Grid from "./Grid.js";
import Pacman from "./Pacman.js";

export default class Game {
  constructor(width = 10, height = 10) {
    this.tickRate = 2000;

    this.grid = new Grid(height, width);
    this.grid.generateGrid();

    const startColumn = Math.floor(this.grid.width / 2);
    const startRow = Math.floor(this.grid.height / 2);
    this.pacman = new Pacman(startColumn, startRow);

    this.setupControls();
  }

  start() {
    this.intervalId = setInterval(() => {
      this.pacman.move(this.grid);
      process.stdout.write("\x1Bc");
      this.render();
    }, this.tickRate);
  }

  clearPacmanFromGrid() {
    this.grid.map.forEach((row) => {
      const pacmanColumnIndex = row.indexOf('😮');
      if (pacmanColumnIndex !== -1) {
        row[pacmanColumnIndex] = ".";
      }
    });
  }

  placePacmanOnGrid() {
    const pacmanRow = this.pacman.row;
    const pacmanColumn = this.pacman.column;

    this.grid.map[pacmanRow][pacmanColumn] = '😮';
  }

  render() {
    this.clearPacmanFromGrid();
    this.placePacmanOnGrid();

    const output = this.grid.map.map((row) => row.join(" ")).join("\n");

    console.log(output);
  }
  setupControls() {
    const keyMap = {
      "\u001b[A": "UP", // Arrow Up
      "\u001b[B": "DOWN", // Arrow Down
      "\u001b[D": "LEFT", // Arrow Left
      "\u001b[C": "RIGHT", // Arrow Right
      w: "UP",
      W: "UP",
      s: "DOWN",
      S: "DOWN",
      a: "LEFT",
      A: "LEFT",
      d: "RIGHT",
      D: "RIGHT",
    };

    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    process.stdin.on("data", (key) => {
      if (key === "\u0003") {
        // Ctrl+C
        process.exit();
      }

      const direction = keyMap[key];
      if (direction) {
        this.pacman.changeDirection(direction);
      }
    });
  }

  // setupControls() {
  //   document.addEventListener("keydown", (event) => {
  //     switch (event.key) {
  //       case "ArrowUp":
  //       case "w":
  //         this.pacman.changeDirection("UP");
  //         break;
  //       case "ArrowDown":
  //       case "s":
  //         this.pacman.changeDirection("DOWN");
  //         break;
  //       case "ArrowLeft":
  //       case "a":
  //         this.pacman.changeDirection("LEFT");
  //         break;
  //       case "ArrowRight":
  //       case "d":
  //         this.pacman.changeDirection("RIGHT");
  //         break;
  //     }
  //   });
  // }
}

new Game().start();
