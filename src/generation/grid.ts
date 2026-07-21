export const CellType = {
    VOID: 255,
    WALL: 0,
    FLOOR: 1,
    DOOR: 2,
};

export class Grid {
    readonly width: number;
    readonly height: number;
    readonly seed: number;
    dungeonGate: [number, number];
    private types: Uint8Array;
    private roomIds: Uint16Array;

    constructor(width: number, height: number, seed: number) {
        this.width = width;
        this.height = height;
        this.seed = seed;
        this.dungeonGate = [0, 0];
        this.types = new Uint8Array(width * height).fill(CellType.VOID);
        this.roomIds = new Uint16Array(width * height);
    }   

    private index(x: number, y: number): number {
        return y * this.width + x;
    }

    // CELL TYPE METHODS
    getCellType(x: number, y: number): number {
        return this.types[this.index(x, y)];
    }

    setCellType(x: number, y: number, type: number): void {
        this.types[this.index(x, y)] = type;
    }

    // ROOM ID METHODS
    getRoomId(x: number, y: number): number {
        return this.roomIds[this.index(x, y)];
    }

    setRoomId(x: number, y: number, roomId: number): void {
        this.roomIds[this.index(x, y)] = roomId;
    }
}