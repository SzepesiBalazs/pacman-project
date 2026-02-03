export default class Pacman {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.direction = "RIGHT";
  }

  changeDirection(newDirection) {
    const allowed = ["UP", "DOWN", "LEFT", "RIGHT"];
    if (allowed.includes(newDirection)) {
      this.direction = newDirection;
    }
  }

  move(grid) {
    let newX = this.x;
    let newY = this.y;

    switch (this.direction) {
      case "UP":
        newY--;
        break;
      case "DOWN":
        newY++;
        break;
      case "LEFT":
        newX--;
        break;
      case "RIGHT":
        newX++;
        break;
    }

    if (grid.isWalkable(newX, newY)) {
      this.x = newX;
      this.y = newY;
    }
  }
}
