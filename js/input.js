import { state } from './state.js';
import { sounds } from './audio.js';
import { JUMP_VEL, DBL_JUMP_VEL, MON_W, MON_H, W, H, LEVELS, TABS, CUST } from './constants.js';
import { inRect, saveSave } from './utils.js';

export function initInput(canvas, actions) {
    const { startLevel, retryLevel, spawnParts } = actions;

    canvas.addEventListener('mousemove', e => {
        const r = canvas.getBoundingClientRect();
        state.input.mouseX = (e.clientX - r.left) * (W / r.width);
        state.input.mouseY = (e.clientY - r.top) * (H / r.height);
    });
    canvas.addEventListener('mouseleave', () => { state.input.mouseX = state.input.mouseY = -1; });

    window.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === ' ') e.preventDefault();
        if (state.current === 'customize') { if (e.key === 'Escape' || e.key === 'Backspace') { state.current = 'title'; } return; }
        if (state.current === 'title') return;
        if (state.current === 'levelComplete') { state.current = 'title'; return; }
        if (state.current === 'gameOver') { retryLevel(); return; }
        if (state.current === 'champion') { state.current = 'title'; state.lvl = 0; state.totalScore = 0; return; }
        if (state.current !== 'playing') return;

        if ((e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w') && !state.input.upDown) {
            state.input.upDown = true;
            const propBoost = state.save.selected.hat === 'propeller' ? 1.25 : 1;
            if (!state.mon.jumping) { state.mon.vy = JUMP_VEL * propBoost; state.mon.jumping = true; state.mon.dblJump = true; sounds.jump(); }
            else if (state.mon.dblJump) {
                state.mon.vy = DBL_JUMP_VEL * propBoost; state.mon.dblJump = false; sounds.dblJump();
                spawnParts(130 + MON_W / 2, state.mon.y + MON_H, 6, '#C4B5FD');
            }
        }
        if (e.key === 'ArrowDown' || e.key === 's') state.mon.ducking = true;
    });

    window.addEventListener('keyup', e => {
        if (e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w') state.input.upDown = false;
        if (e.key === 'ArrowDown' || e.key === 's') state.mon.ducking = false;
    });

    canvas.addEventListener('click', e => {
        const r = canvas.getBoundingClientRect();
        const cx = (e.clientX - r.left) * (W / r.width), cy = (e.clientY - r.top) * (H / r.height);
        handleClick(cx, cy, startLevel, retryLevel);
    });
}

function handleClick(cx, cy, startLevel, retryLevel) {
    if (state.current === 'title') handleTitleClick(cx, cy, startLevel);
    else if (state.current === 'customize') handleCustomizeClick(cx, cy);
    else if (state.current === 'levelComplete') { state.current = 'title'; }
    else if (state.current === 'gameOver') retryLevel();
    else if (state.current === 'champion') { state.current = 'title'; state.lvl = 0; state.totalScore = 0; }
}

function handleTitleClick(cx, cy, startLevel) {
    const lbw = 150, lbh = 46, lbgap = 12, lbTotal = LEVELS.length * (lbw + lbgap) - lbgap;
    const lbStartX = (W - lbTotal) / 2;
    for (let i = 0; i < LEVELS.length; i++) {
        const bx = lbStartX + i * (lbw + lbgap), by = 300;
        if (inRect(cx, cy, bx, by, lbw, lbh)) { state.lvl = i; startLevel(); return; }
    }
    if (inRect(cx, cy, W / 2 - 65, 360, 130, 42)) { state.current = 'customize'; state.customTab = 0; return; }
}

function handleCustomizeClick(cx, cy) {
    if (inRect(cx, cy, 15, 10, 80, 32)) { state.current = 'title'; return; }

    const tabW = 90, tabGap = 10, tabStartX = (W - TABS.length * (tabW + tabGap) + tabGap) / 2;
    for (let i = 0; i < TABS.length; i++) {
        const tx = tabStartX + i * (tabW + tabGap);
        if (inRect(cx, cy, tx, 52, tabW, 38)) { state.customTab = i; return; }
    }

    const cat = TABS[state.customTab];
    const items = CUST[cat];
    const optR = 26, optGap = 14;
    const totalW = items.length * (optR * 2 + optGap) - optGap;
    const startX = (W - totalW) / 2 + optR;
    const optY = 395;

    for (let i = 0; i < items.length; i++) {
        const ox = startX + i * (optR * 2 + optGap);
        const dx = cx - ox, dy2 = cy - optY;
        if (dx * dx + dy2 * dy2 <= (optR + 4) * (optR + 4)) {
            const item = items[i];
            if (state.save.unlocked[cat].includes(item.id)) {
                state.save.selected[cat] = item.id; saveSave(state.save); sounds.buy(); // Actually using buy sound for select? Or coin? Beep(600)?
                // Original code: beep(600,0.08) for select, sndBuy() for buy.
                // Let's use beep directly for select to match original
                const a = new (window.AudioContext || window.webkitAudioContext)();
                const o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination);
                o.frequency.value = 600; g.gain.value = 0.08; g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.08); o.start(); o.stop(a.currentTime + 0.08);
            } else if (state.save.coins >= item.cost) {
                state.save.coins -= item.cost; state.save.unlocked[cat].push(item.id);
                state.save.selected[cat] = item.id; saveSave(state.save); sounds.buy();
            } else {
                state.flashMsg = 'Need more coins!'; state.flashTimer = 90; sounds.nope();
            }
            return;
        }
    }
}
