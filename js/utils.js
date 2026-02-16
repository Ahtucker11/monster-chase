export function inRect(cx, cy, x, y, w, h) {
    return cx >= x && cx <= x + w && cy >= y && cy <= y + h;
}

export function boxOverlap(ax, ay, aw, ah, bx, by, bw, bh, s) {
    return (ax + aw * s) < (bx + bw * (1 - s)) &&
        (ax + aw * (1 - s)) > (bx + bw * s) &&
        (ay + ah * s) < (by + bh * (1 - s)) &&
        (ay + ah * (1 - s)) > (by + bh * s);
}

export function wrap(v, p) {
    return ((v % p) + p) % p;
}

const SAVE_KEY = 'monster-chase-save';

export function loadSave() {
    try {
        const d = JSON.parse(localStorage.getItem(SAVE_KEY));
        if (d && d.coins !== undefined && d.unlocked && d.selected) return d;
    } catch (e) { }
    return {
        coins: 0,
        unlocked: { body: ['purple'], eyes: ['normal'], mouth: ['smile'], hat: ['horns'], shoes: ['red'] },
        selected: { body: 'purple', eyes: 'normal', mouth: 'smile', hat: 'horns', shoes: 'red' }
    };
}

export function saveSave(data) {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (e) { }
}

export function migrateSave(save) {
    if (save.selected.hat === 'none') save.selected.hat = 'horns';
    if (save.unlocked.hat.includes('none')) {
        save.unlocked.hat[save.unlocked.hat.indexOf('none')] = 'horns';
    }
    if (!save.unlocked.hat.includes('horns')) save.unlocked.hat.unshift('horns');
}
