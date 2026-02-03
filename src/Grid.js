export default class Grid {
  constructor(height = 10, width = 10) {
    this.height = height;
    this.width = width;
    this.map = [];
  }

  generateGrid() {
    this.map = [];
    for (let y = 0; y < this.height; y++) {
      const row = [];
      for (let x = 0; x < this.width; x++) {
        row.push(".");
      }
      this.map.push(row);
    }
  }

  isInside(x, y) {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  isWalkable(x, y) {
    return this.isInside(x, y) && this.map[y][x] !== "#";
  }
}
