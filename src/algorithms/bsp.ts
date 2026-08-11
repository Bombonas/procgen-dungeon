import type { Grid } from "../generation/grid";
import { CellType } from "../generation/grid";
import { random } from "../generation/rng";

const MIN_ROOM_SIZE = 6;
const CUTOFF = MIN_ROOM_SIZE * 4;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function dijkstra(grid: Grid, startX: number, startY: number, endX: number, endY: number): void {
  const width = grid.width;
  const height = grid.height;

}

function canSplit(rect: Rect): boolean {
  return rect.w >= MIN_ROOM_SIZE * 2 || rect.h >= MIN_ROOM_SIZE * 2;
}

function addPadding(room: Rect): Rect {
  const xPadding = random(0, (room.w/3));
  const yPadding = random(0, (room.h/3));
  return {
    x: room.x + xPadding,
    y: room.y + yPadding,
    w: room.w - (xPadding + random(0, (room.w/3))),
    h: room.h - (yPadding + random(0, (room.h/3))),
  };
  
}

function makeCorridor(grid: Grid, rect1: Rect, rect2: Rect, vertical: boolean): void {
  let startX = 0;
  let startY = 0;
  let endX= 0; 
  let endY = 0;
  if (vertical) {
    startX = rect1.x + rect1.w - 1;
    startY = random(rect1.y, rect1.y + rect1.h - 1);
    endX = rect2.x;
    endY = random(rect2.y, rect2.y + rect2.h - 1);
  }
  else {
    startX = random(rect1.x, rect1.x + rect1.w - 1);
    startY = rect1.y + rect1.h - 1;
    endX = random(rect2.x, rect2.x + rect2.w - 1);
    endY = rect2.y;
  }
  dijkstra(grid, startX, startY, endX, endY);
}

function fillRoom(grid: Grid, rect: Rect): void {
  const x0 = rect.x;
  const y0 = rect.y;
  const x1 = rect.x + rect.w;
  const y1 = rect.y + rect.h;

  if (x1 <= x0 || y1 <= y0) return;

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      grid.setCellType(x, y, CellType.FLOOR);
    }
  }
}

export function bsp(grid: Grid, rect: Rect): void {
    
    if((rect.w <= CUTOFF || rect.h <= CUTOFF) && random(0, 1) < 0.3) {
        fillRoom(grid, addPadding(rect));
        return;
    }
    
    if (!canSplit(rect)) {
        rect.x++;
        rect.y++;
        rect.w -= 2;
        rect.h -= 2;
        fillRoom(grid, rect);
        return;
    }


    const splitVertically = rect.w > rect.h
    ? true
    : rect.h > rect.w
      ? false
      : random(0, 1) < 0.5;

    if (splitVertically) {
        const splitX = Math.floor(rect.w / 2);
        bsp(grid, { x: rect.x, y: rect.y, w: splitX, h: rect.h });
        bsp(grid, { x: rect.x + splitX, y: rect.y, w: rect.w - splitX, h: rect.h });
    } else {
        const splitY = Math.floor(rect.h / 2);
        bsp(grid, { x: rect.x, y: rect.y, w: rect.w, h: splitY });
        bsp(grid, { x: rect.x, y: rect.y + splitY, w: rect.w, h: rect.h - splitY });
    }
}