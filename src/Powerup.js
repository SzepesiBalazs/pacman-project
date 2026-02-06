export default class PowerUp {
  constructor(row, column) {
    this.row = row;
    this.column = column;
    this.collected = false;
  }

  collect() {
    this.collected = true;
  }
}
