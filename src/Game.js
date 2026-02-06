import Grid from "./Grid.js";
import Pacman from "./Pacman.js";
import PowerUp from "./Powerup.js";

export default class Game {
  constructor(width = 10, height = 10) {
    this.tickRate = 2000;
    this.gameOver = false;

    this.grid = new Grid(height, width);
    this.grid.generateGrid();

    const startColumn = Math.floor(this.grid.width / 2);
    const startRow = Math.floor(this.grid.height / 2);
    this.pacman = new Pacman(startColumn, startRow);

    this.powerUps = this.spawnPowerUps();

    this.setupControls();
  }

  start() {
    this.intervalId = setInterval(() => {
      if (this.gameOver) {
        console.log("Level completed!"); //create level completed for level completions, and gameover for when ghosts catch you.
        clearInterval(this.intervalId);
        return;
      }

      this.pacman.move(this.grid);
      process.stdout.write("\x1Bc");

      this.checkPowerUps();
      this.render();
    }, this.tickRate);
  }

  clearPacmanFromGrid() {
    this.grid.map.forEach((row) => {
      const pacmanIndex = row.indexOf("😮");
      if (pacmanIndex !== -1) row[pacmanIndex] = ".";
    });
  }

  placePacmanOnGrid() {
    this.grid.map[this.pacman.row][this.pacman.column] = "😮";
  }

  render() {
    this.clearPacmanFromGrid();

    this.powerUps.forEach((powerUp) => {
      if (!powerUp.collected) {
        this.grid.map[powerUp.row][powerUp.column] = "⭐";
      }
    });

    this.placePacmanOnGrid();

    const output = this.grid.map.map((row) => row.join(" ")).join("\n");

    console.log(output);
  }

  calculatePowerUpCount() {
    const totalCells = this.grid.width * this.grid.height;
    return Math.max(1, Math.floor(totalCells * 0.04));
  }

  spawnPowerUps() {
    const powerUpCount = this.calculatePowerUpCount();
    const powerUps = [];

    while (powerUps.length < powerUpCount) {
      const row = Math.floor(Math.random() * this.grid.height);
      const column = Math.floor(Math.random() * this.grid.width);

      const positionTaken =
        powerUps.some((p) => p.row === row && p.column === column) ||
        (row === this.pacman.row && column === this.pacman.column);

      if (this.grid.isWalkable(column, row) && !positionTaken) {
        powerUps.push(new PowerUp(row, column));
      }
    }

    return powerUps;
  }

  checkPowerUps() {
    this.powerUps.forEach((powerUp) => {
      if (
        !powerUp.collected &&
        powerUp.row === this.pacman.row &&
        powerUp.column === this.pacman.column
      ) {
        powerUp.collect();
      }
    });

    if (this.areAllPowerUpsCollected()) {
      this.gameOver = true;
    }
    if (this.powerUps.length === 0) return;
  }

  areAllPowerUpsCollected() {
    return this.powerUps.every((p) => p.collected);
  }

  setupControls() {
    const keyMap = {
      "\u001b[A": "UP",
      "\u001b[B": "DOWN",
      "\u001b[D": "LEFT",
      "\u001b[C": "RIGHT",
      w: "UP",
      s: "DOWN",
      a: "LEFT",
      d: "RIGHT",
    };

    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    process.stdin.on("data", (key) => {
      if (key === "\u0003") process.exit();

      const direction = keyMap[key];
      if (direction) this.pacman.changeDirection(direction);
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



//layering: first layer is pacman, it has an exact position (middle). 
//second layer: we have pacman, now we add the ghost in the for corner.
//third layer: obsticles like rock or tree these are random obsticles at random places loop through the grid and search for empty coordinates and fill them in.
//fourth layer: use the same function, to find empty coordinates and fill them with powerups.
//fifth layer: use the same function once again.

//const freeCordinates = [0 => [0,1], 1 => [0,2] ]