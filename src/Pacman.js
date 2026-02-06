export default class Pacman {
  constructor(startColumn, startRow) {
    this.column = startColumn;
    this.row = startRow;

    this.direction = "RIGHT";
  }

  changeDirection(newDirection) {
    const allowedDirections = ["UP", "DOWN", "LEFT", "RIGHT"];

    if (allowedDirections.includes(newDirection)) {
      this.direction = newDirection;
    }
  }

  move(grid) {
    let nextColumn = this.column;
    let nextRow = this.row;

    switch (this.direction) {
      case "UP":
        nextRow--;
        break;
      case "DOWN":
        nextRow++;
        break;
      case "LEFT":
        nextColumn--;
        break;
      case "RIGHT":
        nextColumn++;
        break;
    }

    if (grid.isWalkable(nextColumn, nextRow)) {
      this.column = nextColumn;
      this.row = nextRow;
    }
  }
}


 