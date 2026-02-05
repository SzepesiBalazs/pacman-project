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
  } //isNotInsideGrid and isNotObsticale functions.
}

//put objects inside the grid randomly what pacman has to eat in order to complete the level
//when you eat the last point/object, then go to the next level (display text, console "next level". Wait 3 secs, and start a new grid. (lvl2))
//create a point (in each level, has to be added up through the gameplay) and level tracker inside game.js (always display the actual and all time points right above of the grid.)
//after this done, put obsticles all over the map (like rocks where pacman cant go there, if he does he stops.)