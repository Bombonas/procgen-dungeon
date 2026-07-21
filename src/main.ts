import './style.css';
import { Grid } from './generation/grid';
import { debugMap } from './debug/canvasRenderer';
import { randomWalk } from './algorithms/randomWalk';

function generateDungeon(width: number, height: number, seed: number) {
    const grid = new Grid(width, height, seed);
    randomWalk(grid, seed, 500);
    debugMap(grid);
}

document.getElementById('generate')?.addEventListener('click', () => {
    const widthInput = document.getElementById('width') as HTMLInputElement;
    const heightInput = document.getElementById('height') as HTMLInputElement;
    const seedInput = document.getElementById('seed') as HTMLInputElement;
    const width = parseInt(widthInput.value) || 50;
    const height = parseInt(heightInput.value) || 50;
    const seed = parseInt(seedInput.value) || 7989526;
    generateDungeon(width, height, seed);
});

document.getElementById('generate-random')?.addEventListener('click', () => {
    const widthInput = document.getElementById('width') as HTMLInputElement;
    const heightInput = document.getElementById('height') as HTMLInputElement;
    const width = parseInt(widthInput.value) || 50;
    const height = parseInt(heightInput.value) || 50;
    const seed = Math.floor(Math.random() * 10000000);
    console.log(`Random seed generated: ${seed}`);
    generateDungeon(width, height, seed);
});



