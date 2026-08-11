import './style.css';
import { Grid } from './generation/grid';
import { initRandom } from './generation/rng';
import { debugMap } from './debug/canvasRenderer';
import { randomWalk } from './algorithms/randomWalk';
import { bsp } from './algorithms/bsp';

function generateDungeon(width: number, height: number, seed: number) {
    initRandom(seed);
    const grid = new Grid(width, height, seed);
    //randomWalk(grid, 1000);
    bsp(grid, { x: 0, y: 0, w: width, h: height });
    debugMap(grid);
}

document.getElementById('generate')?.addEventListener('click', () => {
    const widthInput = document.getElementById('width') as HTMLInputElement;
    const heightInput = document.getElementById('height') as HTMLInputElement;
    const seedInput = document.getElementById('seed') as HTMLInputElement;
    const width = parseInt(widthInput.value) || 100;
    const height = parseInt(heightInput.value) || 100;
    const seed = parseInt(seedInput.value) || 2735110;
    generateDungeon(width, height, seed);
});

document.getElementById('generate-random')?.addEventListener('click', () => {
    const widthInput = document.getElementById('width') as HTMLInputElement;
    const heightInput = document.getElementById('height') as HTMLInputElement;
    const width = parseInt(widthInput.value) || 100;
    const height = parseInt(heightInput.value) || 100;
    const seed = Math.floor(Math.random() * 10000000);
    console.log(`Random seed generated: ${seed}`);
    generateDungeon(width, height, seed);
});



