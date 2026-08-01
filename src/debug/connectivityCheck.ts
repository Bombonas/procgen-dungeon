import { Grid, CellType } from "../generation/grid";

function dfs(x: number, y: number, grid: Grid, visited: boolean[][]): void {
    if (x < 0 || x >= grid.width || y < 0 || y >= grid.height) return;
    if (visited[y][x] || grid.getCellType(x, y) !== CellType.FLOOR) return;

    visited[y][x] = true;

    dfs(x + 1, y, grid, visited);
    dfs(x - 1, y, grid, visited);
    dfs(x, y + 1, grid, visited);
    dfs(x, y - 1, grid, visited);
}

export function connectivityCheck(grid: Grid): boolean {
    let visited = Array.from({ length: grid.height }, () => Array(grid.width).fill(false));

    dfs(grid.dungeonGate[0], grid.dungeonGate[1], grid, visited);

    for (let y = 0; y < grid.height; y++) {
        for (let x = 0; x < grid.width; x++) {
            if (grid.getCellType(x, y) === CellType.FLOOR && !visited[y][x]) {
                return false;
            }
        }
    }
    return true;
}
