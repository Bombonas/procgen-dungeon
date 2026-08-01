import type { Grid } from "../generation/grid";
import { CellType } from "../generation/grid";
import { random } from "../generation/rng";


function step(seed: number, x: number, y: number, grid: Grid): [number, number]{
    let emptyTiles: [number, number][] = [];
    let floorTiles: [number, number][] = [];

    for(let i = 0; i < 4; i++) {
        let newX = x;
        let newY = y;

        switch(i) {
            case 0: // Up
                newY--;
                break;
            case 1: // Down
                newY++;
                break;
            case 2: // Left
                newX--;
                break;
            case 3: // Right
                newX++;
                break;
        }

        if (newX > 0 && newX < grid.width-1 && newY > 0 && newY < grid.height-1) {
            if (grid.getCellType(newX, newY) === CellType.VOID) {
                emptyTiles.push([newX, newY]);
            } else if (grid.getCellType(newX, newY) === CellType.FLOOR) {
                floorTiles.push([newX, newY]);
            }
        }
    }

    if(emptyTiles.length === 0 && floorTiles.length === 0) {
        return [-1, -1];
    }
    else if(emptyTiles.length === 0 && floorTiles.length > 0) {
        const randomIndex = random(seed, 0, floorTiles.length - 1);
        return floorTiles[randomIndex];
    }
    else{
        const randomIndex = random(seed, 0, emptyTiles.length - 1);
        return emptyTiles[randomIndex];
    }
}

function setWalls(grid: Grid): void {
    for (let y = 0; y < grid.height; y++) {
        for (let x = 0; x < grid.width; x++) {
            if (grid.getCellType(x, y) === CellType.FLOOR) {
                for (let dy = -1; dy <= 1; dy++) {  
                    for (let dx = -1; dx <= 1; dx++) {
                        const nx = x + dx;
                        const ny = y + dy;
                        if (nx >= 0 && nx < grid.width && ny >= 0 && ny < grid.height) {
                            if (grid.getCellType(nx, ny) === CellType.VOID) {
                                grid.setCellType(nx, ny, CellType.WALL);
                            }
                        }
                    }
                }
            }
        }
    }
}

export function randomWalk(grid: Grid, seed: number, steps: number): void {
    let dungeonPos: [number, number] = random(seed, 0, 1) === 1
        ? [grid.width - 1, grid.height - 1]
        : [0, 0];

    const axis = random(seed + 1, 0, 1); // 0 = X, 1 = Y
    const bound = axis === 0 ? grid.width - 1 : grid.height - 1;

    dungeonPos[axis] = random(seed + 2, 1, bound-1);

    grid.setCellType(dungeonPos[0], dungeonPos[1], CellType.FLOOR);

    for(let i = 0; i < steps; i++) {
        const [newX, newY] = step(seed + i + 3, dungeonPos[0], dungeonPos[1], grid);
        if(newX === -1 && newY === -1) {
            break;
        }
        dungeonPos = [newX, newY];
        grid.setCellType(newX, newY, CellType.FLOOR);
    }
    setWalls(grid);
}