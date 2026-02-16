let audioCtx = null;

export function getAudioContext() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

export function beep(f, d, t = 'sine', v = 0.07) {
    try {
        const a = getAudioContext(), o = a.createOscillator(), g = a.createGain();
        o.connect(g);
        g.connect(a.destination);
        o.type = t;
        o.frequency.value = f;
        g.gain.value = v;
        g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + d);
        o.start();
        o.stop(a.currentTime + d);
    } catch (e) { }
}

export const sounds = {
    jump: () => { beep(500, 0.12); setTimeout(() => beep(700, 0.08), 50); },
    dblJump: () => { beep(700, 0.08); setTimeout(() => beep(950, 0.12), 50); },
    coin: () => { beep(880, 0.08); setTimeout(() => beep(1200, 0.12), 80); },
    hit: () => { beep(150, 0.3, 'sawtooth', 0.1); },
    win: () => {
        beep(523, 0.12);
        setTimeout(() => beep(659, 0.12), 120);
        setTimeout(() => beep(784, 0.12), 240);
        setTimeout(() => beep(1047, 0.25), 360);
    },
    gameOver: () => {
        beep(400, 0.2, 'triangle');
        setTimeout(() => beep(300, 0.2, 'triangle'), 180);
        setTimeout(() => beep(200, 0.35, 'triangle'), 360);
    },
    buy: () => {
        beep(600, 0.08);
        setTimeout(() => beep(800, 0.08), 80);
        setTimeout(() => beep(1000, 0.12), 160);
    },
    nope: () => {
        beep(200, 0.15, 'square', 0.05);
        setTimeout(() => beep(150, 0.15, 'square', 0.05), 100);
    }
};
