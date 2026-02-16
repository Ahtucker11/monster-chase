import { W, H, GROUND, GRAVITY, MON_W, MON_H, DUCK_H, MON_X, LEVELS } from './constants.js';
import { state, resetLevelState } from './state.js';
import { loadSave, migrateSave, saveSave, boxOverlap } from './utils.js';
import { genLevel, drawObs, drawCoins, drawLaser, drawFinish, drawEnemies } from './level.js';
import { drawBg } from './backgrounds.js';
import { drawMonsterAt } from './monster.js';
import { drawHUD, drawTitle, drawCustomize, drawLevelComplete, drawGameOver, drawChampion } from './ui.js';
import { initInput } from './input.js';
import { sounds } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

// Initialize save
state.save = loadSave();
migrateSave(state.save);
saveSave(state.save);

function spawnParts(x, y, n, color) {
    for (let i = 0; i < n; i++) state.particles.push({ x, y, vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 1) * 4, life: 25 + Math.random() * 20, ml: 45, color, sz: 2 + Math.random() * 3 });
}

function spawnText(x, y, txt, color) {
    state.texts.push({ x, y, txt, color, life: 50 });
}

function startLevel() {
    resetLevelState();
    genLevel();
}

function retryLevel() {
    startLevel();
}

function restartAfterHit() {
    resetLevelState();
    genLevel();
    // Keep score? No, original code resets lvlScore but keeps totalScore?
    // Original: scroll=0;lvlScore=0;hitTimer=0;shake=0; ... state='playing';
    // So yes, lvlScore resets.
}

function update(dt) {
    state.frame++;
    if (state.flashTimer > 0) state.flashTimer -= dt;
    if (state.current !== 'playing') return;

    if (state.hitTimer > 0) {
        state.hitTimer -= dt; state.mon.flash = state.hitTimer;
        if (state.hitTimer <= 0) restartAfterHit();
        return;
    }

    if (state.magnetTimer > 0) state.magnetTimer -= dt;

    const L = LEVELS[state.lvl];
    state.scroll += L.speed * dt;
    state.mon.rf += dt;

    if (state.mon.jumping) {
        state.mon.vy += GRAVITY * dt; state.mon.y += state.mon.vy * dt;
        if (state.mon.y >= GROUND - MON_H) {
            state.mon.y = GROUND - MON_H;
            state.mon.vy = 0;
            state.mon.jumping = false;
            state.mon.dblJump = true;
            spawnParts(MON_X + MON_W / 2, GROUND, 4, '#B4A08C');
        }
    }

    state.laserX += L.laserSpd * dt;
    if (state.laserX + 12 >= MON_X) { sounds.gameOver(); state.current = 'gameOver'; return; }

    if (state.scroll >= L.length - MON_X) {
        state.totalScore += state.lvlScore; state.save.coins += state.lvlScore; saveSave(state.save); sounds.win();
        if (state.lvl >= LEVELS.length - 1) state.current = 'champion'; else state.current = 'levelComplete';
        return;
    }

    const mh = state.mon.ducking ? DUCK_H : MON_H;
    const my = state.mon.ducking ? GROUND - DUCK_H : state.mon.y;
    const mx = MON_X;

    for (const o of state.obstacles) {
        const sx = o.x - state.scroll;
        if (sx < -100 || sx > W + 100) continue;
        let oy = o.y, oh = o.h; if (o.type === 'tree') { oy = o.y; oh = 45; }
        if (boxOverlap(mx, my, MON_W, mh, sx, oy, o.w, oh, 0.18)) { // HBOX passed as arg or imported? Imported HBOX is 0.18.
            if (state.mon.shield) {
                state.mon.shield = false;
                state.hitTimer = 35; state.mon.flash = 35; // Brief invulnerability
                sounds.hit(); // Maybe a different sound?
                spawnParts(mx + MON_W / 2, my + mh / 2, 10, '#60A5FA');
                return;
            }
            sounds.hit(); state.hitTimer = 35; state.mon.flash = 35; state.shake = 10;
            spawnParts(mx + MON_W / 2, my + mh / 2, 10, '#EF4444'); return;
        }
    }

    for (const e of state.enemies) {
        const sx = e.x - state.scroll;
        if (sx < -100 || sx > W + 100) continue;

        // Update Y for collision
        const ey = e.y + Math.sin(state.frame * 0.1 + e.offset) * 20;

        if (boxOverlap(mx, my, MON_W, mh, sx, ey, e.w, e.h, 0.2)) {
            if (state.mon.shield) {
                state.mon.shield = false;
                state.hitTimer = 35; state.mon.flash = 35;
                sounds.hit();
                spawnParts(mx + MON_W / 2, my + mh / 2, 10, '#60A5FA');
                return;
            }
            sounds.hit(); state.hitTimer = 35; state.mon.flash = 35; state.shake = 10;
            spawnParts(mx + MON_W / 2, my + mh / 2, 10, '#EF4444'); return;
        }
    }

    for (const c of state.coins) {
        if (c.got) continue;
        let sx = c.x - state.scroll;

        // Magnet effect
        if (state.magnetTimer > 0 && sx < W && sx > 0) {
            const dx = (mx + MON_W / 2) - sx;
            const dy = (my + mh / 2) - c.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 300) {
                c.x += (dx / dist) * 10 * dt;
                c.y += (dy / dist) * 10 * dt;
                sx = c.x - state.scroll; // Update sx
            }
        }

        if (sx < -30 || sx > W + 30) continue;
        const dx = (mx + MON_W / 2) - sx, dy2 = (my + mh / 2) - c.y;
        if (dx * dx + dy2 * dy2 < (MON_W / 2 + 12) * (MON_W / 2 + 12)) {
            c.got = true;

            if (c.type === 'shield') {
                state.mon.shield = true;
                sounds.buy(); // Power-up sound
                spawnParts(sx, c.y, 8, '#3B82F6');
                spawnText(sx, c.y - 15, 'SHIELD!', '#3B82F6');
            } else if (c.type === 'magnet') {
                state.magnetTimer = 600; // 10 seconds approx? (60fps * 10) -> dt is ~1.. so 600 frames?
                // update uses dt which is relative to 16ms. So 600 is ~10 seconds.
                sounds.buy();
                spawnParts(sx, c.y, 8, '#EF4444');
                spawnText(sx, c.y - 15, 'MAGNET!', '#EF4444');
            } else {
                const val = c.type === 'yellow' ? 1 : c.type === 'red' ? 2 : 3;
                state.lvlScore += val; sounds.coin();
                spawnParts(sx, c.y, 5, c.type === 'yellow' ? '#FFD700' : c.type === 'red' ? '#EF4444' : '#22C55E');
                spawnText(sx, c.y - 15, '+' + val, c.type === 'yellow' ? '#FFD700' : c.type === 'red' ? '#EF4444' : '#22C55E');
            }
        }
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.1 * dt; p.life -= dt;
        if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.texts.length - 1; i >= 0; i--) {
        state.texts[i].y -= 1 * dt; state.texts[i].life -= dt;
        if (state.texts[i].life <= 0) state.texts.splice(i, 1);
    }
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);
}

function render() {
    ctx.save();
    if (state.shake > 0) ctx.translate((Math.random() - 0.5) * state.shake * 2, (Math.random() - 0.5) * state.shake * 2);

    if (state.current === 'title') drawTitle(ctx);
    else if (state.current === 'customize') drawCustomize(ctx);
    else if (state.current === 'champion') drawChampion(ctx);
    else {
        drawBg(ctx); drawFinish(ctx); drawObs(ctx); drawEnemies(ctx); drawCoins(ctx);

        // Draw Monster (Inline logic from original)
        const h = state.mon.ducking ? DUCK_H : MON_H;
        let y = state.mon.ducking ? GROUND - DUCK_H : state.mon.y;
        let mstate = 'run';
        if (state.mon.jumping) mstate = 'jump'; if (state.mon.ducking) mstate = 'duck'; if (state.mon.flash > 0) mstate = 'hit';
        if (state.mon.flash > 0 && Math.floor(state.mon.flash / 3) % 2 === 0) ctx.globalAlpha = 0.3;
        drawMonsterAt(ctx, MON_X, y, MON_W, h, state.mon.rf, mstate, 1);
        // Running dust
        if (!state.mon.jumping && !state.mon.ducking && state.mon.rf % 8 < 4) {
            ctx.fillStyle = 'rgba(180,160,140,0.35)';
            for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(MON_X - 5 - Math.random() * 15, GROUND - 3 + Math.random() * 5, 2 + Math.random() * 3, 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.globalAlpha = 1;

        drawLaser(ctx);
        for (const p of state.particles) { ctx.globalAlpha = p.life / p.ml; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2); ctx.fill(); }
        ctx.globalAlpha = 1;
        for (const t of state.texts) { ctx.globalAlpha = t.life / 50; ctx.fillStyle = t.color; ctx.font = 'bold 18px Arial'; ctx.textAlign = 'center'; ctx.fillText(t.txt, t.x, t.y); }
        ctx.globalAlpha = 1;
        drawHUD(ctx);
        if (state.current === 'levelComplete') drawLevelComplete(ctx);
        if (state.current === 'gameOver') drawGameOver(ctx);
    }
    ctx.restore();
}

let last = 0;
function loop(ts) {
    const dt = Math.min((ts - last) / 16.667, 3);
    last = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
}

// Init
initInput(canvas, { startLevel, retryLevel, spawnParts });
requestAnimationFrame(loop);
