function mulberry32(a: number): number {
    a += 0x6D2B79F5;
    let r = Math.imul(a ^ (a >>> 15), a | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
}

export function random(seed: number, min: number, max: number): number {
    return Math.floor(mulberry32(seed) * (max - min + 1)) + min;
}