import { LEVELS, GROUND, W, H } from './constants.js';
import { state } from './state.js';
import { rr } from './drawing.js';

export function genLevel() {
    const L = LEVELS[state.lvl];
    state.obstacles = [];
    state.coins = [];
    let x = 550;
    while (x < L.length - 350) {
        const t = Math.random() < 0.5 ? 'rock' : 'tree';
        if (t === 'rock') {
            state.obstacles.push({ type: 'rock', x, y: GROUND - 42, w: 50, h: 42 });
            state.coins.push({ x: x + 25, y: GROUND - 115, type: 'yellow', got: false });
            if (Math.random() < 0.4) state.coins.push({ x: x + 65, y: GROUND - 145, type: 'red', got: false });
        } else {
            state.obstacles.push({ type: 'tree', x, y: GROUND - 85, w: 85, h: 85, th: 125 });
            state.coins.push({ x: x - 25, y: GROUND - 22, type: 'yellow', got: false });
            if (Math.random() < 0.35) state.coins.push({ x: x + 50, y: GROUND - 22, type: 'red', got: false });
        }

        // Power-ups
        if (Math.random() < 0.05) state.coins.push({ x: x + 100, y: GROUND - 60 - Math.random() * 80, type: 'shield', got: false });
        else if (Math.random() < 0.05) state.coins.push({ x: x + 100, y: GROUND - 60 - Math.random() * 80, type: 'magnet', got: false });

        // Enemies
        if (Math.random() < 0.3) {
            const ey = GROUND - 50 - Math.random() * 80;
            state.enemies.push({ x: x + 180, y: ey, w: 40, h: 30, type: 'bat', sy: ey, offset: Math.random() * Math.PI * 2 });
        }

        if (Math.random() < 0.22) state.coins.push({ x: x + 130, y: 80 + Math.random() * 40, type: 'green', got: false });
        if (Math.random() < 0.45) {
            const mx = x + L.gap / 2;
            state.coins.push({ x: mx, y: GROUND - 55 - Math.random() * 70, type: 'yellow', got: false });
        }
        x += L.gap + Math.random() * 130;
    }
}

export function drawObs(ctx) {
    const th = LEVELS[state.lvl].theme;
    for (const o of state.obstacles) {
        const sx = o.x - state.scroll;
        if (sx < -120 || sx > W + 120) continue;
        if (o.type === 'rock') drawRock(ctx, sx, o.y, o.w, o.h, th);
        else drawTree(ctx, sx, o.y, o.w, o.h, o.th, th);
    }
}

export function drawEnemies(ctx) {
    for (const e of state.enemies) {
        const sx = e.x - state.scroll;
        if (sx < -50 || sx > W + 50) continue;

        // Animate y
        const y = e.y + Math.sin(state.frame * 0.1 + e.offset) * 20;

        // Draw Bat
        ctx.fillStyle = '#1F2937';
        ctx.beginPath(); ctx.arc(sx + e.w / 2, y + e.h / 2, 10, 0, Math.PI * 2); ctx.fill();

        // Wings
        const wf = Math.sin(state.frame * 0.5);
        ctx.beginPath();
        ctx.moveTo(sx + e.w / 2 - 5, y + e.h / 2);
        ctx.quadraticCurveTo(sx - 10, y + e.h / 2 - 10 + wf * 10, sx + e.w / 2 - 20, y + e.h / 2 - 5);
        ctx.lineTo(sx + e.w / 2 - 5, y + e.h / 2 + 5);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(sx + e.w / 2 + 5, y + e.h / 2);
        ctx.quadraticCurveTo(sx + e.w + 10, y + e.h / 2 - 10 + wf * 10, sx + e.w / 2 + 20, y + e.h / 2 - 5);
        ctx.lineTo(sx + e.w / 2 + 5, y + e.h / 2 + 5);
        ctx.fill();

        // Eyes
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(sx + e.w / 2 - 3, y + e.h / 2 - 1, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(sx + e.w / 2 + 3, y + e.h / 2 - 1, 2, 0, Math.PI * 2); ctx.fill();
    }
}

function drawRock(ctx, x, y, w, h, th) {
    if (th === 'forest') {
        ctx.fillStyle = '#6B7280'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2 + 4, w / 2 + 2, h / 2 + 2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9CA3AF'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2 - 2, h / 2 - 2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(x + w * 0.3, y + 5, 5, 0, Math.PI * 2); ctx.arc(x + w * 0.65, y + 3, 4, 0, Math.PI * 2); ctx.fill();
    } else if (th === 'candy') {
        const cc = ['#EF4444', '#8B5CF6', '#22C55E', '#3B82F6'];
        ctx.fillStyle = cc[Math.floor(x / 100) % 4]; ctx.beginPath(); ctx.arc(x + w / 2, y + h, w / 2 + 3, Math.PI, 0); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.arc(x + w * 0.35, y + h - h * 0.4, 6, 0, Math.PI * 2); ctx.fill();
    } else {
        ctx.fillStyle = '#EF4444'; rr(ctx, x + 10, y + 8, 30, h - 8, 5); ctx.fill(); ctx.fillStyle = '#DC2626'; ctx.fillRect(x + 5, y + 12, 40, 8);
        ctx.fillStyle = '#B91C1C'; rr(ctx, x + 15, y, 20, 12, 4); ctx.fill();
    }
}

function drawTree(ctx, x, y, w, h, trH, th) {
    if (th === 'forest') {
        ctx.fillStyle = '#92400E'; ctx.fillRect(x + w / 2 - 8, GROUND - trH, 16, trH);
        ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.arc(x + w / 2, y - 5, 42, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(x + w / 2 - 15, y - 15, 28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(x + w / 2 + 18, y - 10, 22, 0, Math.PI * 2); ctx.fill();
    } else if (th === 'candy') {
        ctx.fillStyle = '#FFF'; ctx.fillRect(x + w / 2 - 5, GROUND - trH, 10, trH);
        const lc = ['#FF69B4', '#A855F7', '#38BDF8'];
        ctx.fillStyle = lc[Math.floor(x / 150) % 3]; ctx.beginPath(); ctx.arc(x + w / 2, y - 5, 40, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + w / 2, y - 5, 15 + i * 9, i * 0.8, i * 0.8 + Math.PI); ctx.stroke(); }
    } else {
        ctx.fillStyle = '#78716C'; ctx.fillRect(x + w / 2 - 4, GROUND - trH, 8, trH); ctx.fillRect(x + w - 8, GROUND - trH, 8, trH);
        ctx.fillStyle = '#DC2626'; ctx.fillRect(x - 10, y - 5, w + 20, 12); ctx.fillStyle = '#B91C1C';
        for (let i = 0; i < 6; i++) ctx.fillRect(x - 10 + i * ((w + 20) / 6), y - 5, (w + 20) / 12, 12);
    }
}

export function drawCoins(ctx) {
    for (const c of state.coins) {
        if (c.got) continue;
        const sx = c.x - state.scroll;
        if (sx < -30 || sx > W + 30) continue;
        const sq = Math.abs(Math.cos(state.frame * 0.08 + c.x * 0.01)), r = 12;
        ctx.save(); ctx.translate(sx, c.y);

        if (c.type === 'shield') {
            ctx.scale(Math.max(sq, 0.8), Math.max(sq, 0.8));
            ctx.fillStyle = '#3B82F6'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#FFF'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('S', 0, 1);
        } else if (c.type === 'magnet') {
            ctx.scale(Math.max(sq, 0.8), Math.max(sq, 0.8));
            ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('M', 0, 1);
            ctx.strokeStyle = '#DDD'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 14, Math.PI, 0); ctx.stroke();
        } else {
            ctx.scale(Math.max(sq, 0.15), 1);
            ctx.fillStyle = c.type === 'yellow' ? '#FFD700' : c.type === 'red' ? '#EF4444' : '#22C55E';
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-2, -3, r * 0.4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.font = 'bold 10px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(c.type === 'yellow' ? '1' : c.type === 'red' ? '2' : '3', 0, 1);
        }
        ctx.restore();
    }
}

export function drawLaser(ctx) {
    const grd = ctx.createLinearGradient(state.laserX - 30, 0, state.laserX + 15, 0);
    grd.addColorStop(0, 'rgba(239,68,68,0)'); grd.addColorStop(0.5, 'rgba(239,68,68,0.7)');
    grd.addColorStop(0.8, 'rgba(252,165,165,0.9)'); grd.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.fillStyle = grd; ctx.fillRect(state.laserX - 60, 0, 75, H);
    const pulse = Math.sin(state.frame * 0.1) * 0.2 + 0.6;
    ctx.fillStyle = `rgba(239,68,68,${pulse * 0.3})`; ctx.fillRect(state.laserX - 80, 0, 90, H);
    ctx.fillStyle = '#FFF'; ctx.fillRect(state.laserX + 10, 0, 3, H);
    ctx.fillStyle = '#FDE68A';
    for (let i = 0; i < 5; i++) { const sy = (state.frame * 3 + i * 90) % H; ctx.beginPath(); ctx.arc(state.laserX + 12 + Math.sin(state.frame * 0.2 + i) * 5, sy, 2, 0, Math.PI * 2); ctx.fill(); }
}

export function drawFinish(ctx) {
    const L = LEVELS[state.lvl], fx = L.length - state.scroll; if (fx > W + 50 || fx < -50) return;
    ctx.fillStyle = '#FFF'; ctx.fillRect(fx - 3, GROUND - 150, 6, 150);
    for (let r = 0; r < 3; r++)for (let c = 0; c < 8; c++) { ctx.fillStyle = (r + c) % 2 === 0 ? '#111' : '#FFF'; ctx.fillRect(fx - 40 + c * 10, GROUND - 150 + r * 10, 10, 10); }
    ctx.fillStyle = '#EAB308'; ctx.font = 'bold 14px Arial'; ctx.textAlign = 'center'; ctx.fillText('FINISH!', fx, GROUND - 155);
    const bc2 = ['#EF4444', '#3B82F6', '#22C55E', '#EAB308'];
    for (let i = 0; i < 4; i++) {
        const bx = fx - 25 + i * 18, by = GROUND - 170 - Math.sin(state.frame * 0.05 + i) * 8;
        ctx.fillStyle = bc2[i]; ctx.beginPath(); ctx.ellipse(bx, by, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#666'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, by + 10); ctx.lineTo(bx, GROUND - 150); ctx.stroke();
    }
}
