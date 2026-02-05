export default class Monster{
    constructor(){}
}

//inside setinterval, go through the grid. if finds a monster, get their position, and make sure that they move towards pacman using direction and also make sure that no matter what the grids sizes are, the ghosts always spawn at the 4 corners of the game. Reverse of pacman, where in pacman i change directions, here from pacmans position where I calculate the direction based on this.pacman.actualposition and this.monster.position not by keybind, but by math