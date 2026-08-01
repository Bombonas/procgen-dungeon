import { Grid, CellType } from '../generation/grid';
import { connectivityCheck } from './connectivityCheck';

function computeSize(containerW: number, containerH: number, grid: Grid): { w: number; h: number } {
    let w = containerW;
    let h = containerH;

    if (w / h < grid.width / grid.height) {
        h = w * grid.height / grid.width;
    } else {
        w = h * grid.width / grid.height;
    }

    return { w: Math.round(w), h: Math.round(h) };
}

function drawTiles(ctx: CanvasRenderingContext2D, w: number, h: number, grid: Grid): void {
    const cellW = w / grid.width;
    const cellH = h / grid.height;

    for (let y = 0; y < grid.height; y++) {
        for (let x = 0; x < grid.width; x++) {
            const cellType = grid.getCellType(x, y);
            switch (cellType) {
                case CellType.VOID:
                    ctx.fillStyle = "#2a2929";
                    break;
                case CellType.WALL:
                    ctx.fillStyle = "#777";
                    break;
                case CellType.FLOOR:
                    ctx.fillStyle = "#ccc";
                    break;
                case CellType.DOOR:
                    ctx.fillStyle = "#ff0";
                    break; 
                default:
                    ctx.fillStyle = "rgb(255, 0, 255)";
            }
            // ctx.fillStyle = cellType === CellType.FLOOR ? "#ccc" : "#2a2929";
            ctx.fillRect(x * cellW, y * cellH, cellW, cellH);
        }
    }
    ctx.stroke();
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, grid: Grid): void {
    //ctx.clearRect(0, 0, w, h);
    //ctx.strokeStyle = "#000";
    ctx.beginPath();

    for (let y = 0; y <= grid.height; y++) {
        ctx.moveTo(0, y * h / grid.height);
        ctx.lineTo(w, y * h / grid.height);
    }
    for (let x = 0; x <= grid.width; x++) {
        ctx.moveTo(x * w / grid.width, 0);
        ctx.lineTo(x * w / grid.width, h);
    }
    ctx.stroke();
}

export function debugMap(grid: Grid): void {
    const initialSize = computeSize(600, 600, grid);

    const mapWindow = window.open(
        '/src/debug/debugMap.html',
        'Map Debugger',
        `width=${initialSize.w},height=${initialSize.h}`
    );

    if (!mapWindow) return;

    mapWindow.addEventListener('load', () => {
        const c = mapWindow.document.getElementById("map-debugger-canvas") as HTMLCanvasElement | null;
        if (!c) return;

        const ctx = c.getContext("2d");
        if (!ctx) return;

        const render = () => {
            const { w, h } = computeSize(mapWindow.innerWidth, mapWindow.innerHeight, grid);
            c.width = w;
            c.height = h;
            drawTiles(ctx, w, h, grid);
            drawGrid(ctx, w, h, grid);
        };
        
        render();

        const statusEl = mapWindow.document.getElementById("status");
        if (statusEl) {
            const isConnected = connectivityCheck(grid);
            statusEl.textContent = isConnected
                ? "CONNECTED DUNGEON"
                : "NOT CONNECTED DUNGEON";
            statusEl.style.color = isConnected ? "#4caf50" : "#f44336";
        }

        let resizeTimeout: number | undefined;
        mapWindow.addEventListener('resize', () => {
            if (resizeTimeout !== undefined) {
                mapWindow.clearTimeout(resizeTimeout);
            }
            resizeTimeout = mapWindow.setTimeout(render, 100);
        });
    });
}