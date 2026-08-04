import type { Grid } from "../generation/grid";
import { CellType } from "../generation/grid";
import { random } from "../generation/rng";

const MIN_ROOM_SIZE = 6;
const ROOM_MARGIN = 1;
const CUTOFF = MIN_ROOM_SIZE * 2;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function canSplit(rect: Rect): boolean {
  return rect.w >= MIN_ROOM_SIZE * 2 || rect.h >= MIN_ROOM_SIZE * 2;
}

function fillRoom(grid: Grid, rect: Rect): void {
  const x0 = rect.x + ROOM_MARGIN;
  const y0 = rect.y + ROOM_MARGIN;
  const x1 = rect.x + rect.w - ROOM_MARGIN;
  const y1 = rect.y + rect.h - ROOM_MARGIN;

  if (x1 <= x0 || y1 <= y0) return;

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      grid.setCellType(x, y, CellType.FLOOR);
    }
  }
}

/*
CORNERS
    0: top left
    1: top right
    2: bottom right
    3: bottom left
*/
export function bsp(grid: Grid, rect: Rect): void {
    if (!canSplit(rect)) {
        fillRoom(grid, rect);
        return;
    }

    if(rect.w <= CUTOFF && rect.h <= CUTOFF && random(0, 1) < 0.3) {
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