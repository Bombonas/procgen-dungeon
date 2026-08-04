function createRandom(seed: number) {
    let state = seed;

    return function (min: number, max: number): number {
        state = (state + 0x6D2B79F5) | 0;
        let r = Math.imul(state ^ (state >>> 15), state | 1);
        r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
        const value = ((r ^ (r >>> 14)) >>> 0) / 4294967296;
        return Math.floor(value * (max - min + 1)) + min;
    };
}

let rng: ReturnType<typeof createRandom> | null = null;

export function initRandom(seed: number): void {
    rng = createRandom(seed);
}

export function random(min: number, max: number): number {
    if (!rng) {
        throw new Error('Random not initialized.');
    }
    return rng(min, max);
}