import './style.css';
import { random } from './generation/rng';
import { Grid } from './generation/grid';
import { debugMap } from './debug/canvasRenderer';

function generateDungeon(width: number, height: number) {
    const grid = new Grid(width, height);
    debugMap(grid);
}

generateDungeon(90, 50);



