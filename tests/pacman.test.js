import { jest } from "@jest/globals";
import Grid from "../src/Grid.js";
import Pacman from "../src/Pacman.js";
import Game from "../src/Game.js";

describe("Pacman Tests", () => {
  let grid;

  beforeEach(() => {
    grid = new Grid(5, 5);
    jest.useFakeTimers();
    grid.generateGrid();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("generates grid with correct size", () => {
    const smallGrid = new Grid(3, 4);
    smallGrid.generateGrid();

    expect(smallGrid.map.length).toBe(3);
    expect(smallGrid.map[0].length).toBe(4);
  });

  test("grid cells are initialized with '.'", () => {
    const smallGrid = new Grid(2, 2);
    smallGrid.generateGrid();

    expect(smallGrid.map[0][0]).toBe(".");
    expect(smallGrid.map[1][1]).toBe(".");
  });

  test("isWalkable returns false outside grid", () => {
    const smallGrid = new Grid(2, 2);
    smallGrid.generateGrid();

    expect(smallGrid.isWalkable(-1, 0)).toBe(false);
    expect(smallGrid.isWalkable(0, 5)).toBe(false);
  });

  test("Pacman moves RIGHT by default", () => {
    const pacman = new Pacman(2, 2);
    pacman.move(grid);

    expect(pacman.column).toBe(3);
    expect(pacman.row).toBe(2);
  });

  test("Pacman changes direction to UP", () => {
    const pacman = new Pacman(2, 2);
    pacman.changeDirection("UP");
    pacman.move(grid);

    expect(pacman.column).toBe(2);
    expect(pacman.row).toBe(1);
  });

  test("Pacman does not move outside the grid", () => {
    const pacman = new Pacman(0, 0);
    pacman.changeDirection("LEFT");
    pacman.move(grid);

    expect(pacman.column).toBe(0);
    expect(pacman.row).toBe(0);
  });

  test("Pacman moves RIGHT once after 2000ms", () => {
    const game = new Game(10, 10);

    const startColumn = game.pacman.column;
    const startRow = game.pacman.row;

    game.start();

    jest.advanceTimersByTime(2000);

    expect(game.pacman.column).toBe(startColumn + 1);
    expect(game.pacman.row).toBe(startRow);
  });

  test("Pacman moves RIGHT three times after 6000ms", () => {
    const game = new Game(10, 10);

    const startColumn = game.pacman.column;
    const startRow = game.pacman.row;

    game.start();

    jest.advanceTimersByTime(6000);

    expect(game.pacman.column).toBe(startColumn + 3);
    expect(game.pacman.row).toBe(startRow);
  });

  test("Pacman moves UP three times after direction change", () => {
    const game = new Game(10, 10);

    const startColumn = game.pacman.column;
    const startRow = game.pacman.row;

    game.pacman.changeDirection("UP");
    game.start();

    jest.advanceTimersByTime(6000);

    expect(game.pacman.column).toBe(startColumn);
    expect(game.pacman.row).toBe(startRow - 3);
  });

  test("Pacman moves LEFT three times", () => {
    const game = new Game(10, 10);

    const startColumn = game.pacman.column;
    const startRow = game.pacman.row;
    const expectedColumn = startColumn - 3;

    game.pacman.changeDirection("LEFT");
    game.start();

    jest.advanceTimersByTime(6000);

    expect(game.pacman.column).toBe(expectedColumn);
    expect(game.pacman.row).toBe(startRow);
  });

  test("spawns at least one power-up", () => {
    const game = new Game(10, 10);

    expect(game.powerUps.length).toBeGreaterThan(0);
  });

  test("game does NOT end immediately", () => {
    const game = new Game(10, 10);

    expect(game.gameOver).toBe(false);
  });
});
