import { W, H, GROUND, LEVELS } from './constants.js';
import { state } from './state.js';
import { cloud, rr } from './drawing.js';
import { wrap } from './utils.js';

function bgForest(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#87CEEB'); g.addColorStop(1, '#E0F7FA');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, GROUND);
    ctx.fillStyle = '#FFD54F'; ctx.beginPath(); ctx.arc(680, 55, 35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF9C4'; ctx.beginPath(); ctx.arc(680, 55, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    cloud(ctx, wrap(800 - state.scroll * 0.03, 950) - 75, 50, 1);
    cloud(ctx, wrap(400 - state.scroll * 0.02, 950) - 75, 80, 0.8);
    cloud(ctx, wrap(100 - state.scroll * 0.04, 950) - 75, 35, 1.1);
    ctx.fillStyle = '#2E7D32';
    for (let i = 0; i < 6; i++) { const hx = wrap(i * 200 - state.scroll * 0.1, 1200) - 200; ctx.beginPath(); ctx.arc(hx, GROUND, 130 + (i % 3) * 20, Math.PI, 0); ctx.fill(); }
    for (let i = 0; i < 8; i++) {
        const tx = wrap(i * 140 - state.scroll * 0.3, 1120) - 140;
        ctx.fillStyle = '#5D4037'; ctx.fillRect(tx + 12, GROUND - 90, 8, 90);
        ctx.fillStyle = '#43A047'; ctx.beginPath(); ctx.arc(tx + 16, GROUND - 95, 28, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#4CAF50'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#66BB6A';
    for (let i = 0; i < 32; i++) {
        const gx = wrap(i * 26 - state.scroll, 840) - 20;
        ctx.beginPath(); ctx.moveTo(gx, GROUND); ctx.lineTo(gx + 4, GROUND - 7); ctx.lineTo(gx + 8, GROUND); ctx.fill();
    }
}

function bgCandy(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#E8B4F8'); g.addColorStop(1, '#FFD4E8');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, GROUND);
    const rc = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6'];
    for (let i = rc.length - 1; i >= 0; i--) { ctx.strokeStyle = rc[i]; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(400, 250, 280 - i * 10, Math.PI + 0.4, -0.4); ctx.stroke(); }
    ctx.fillStyle = '#FFB6C1'; cloud(ctx, wrap(700 - state.scroll * 0.03, 950) - 75, 50, 1);
    ctx.fillStyle = '#B0E0FF'; cloud(ctx, wrap(300 - state.scroll * 0.02, 950) - 75, 75, 0.9);
    ctx.fillStyle = '#D8B4FE'; cloud(ctx, wrap(500 - state.scroll * 0.04, 950) - 75, 30, 0.7);
    const cc = ['#FF69B4', '#FF1493', '#DA70D6'];
    for (let i = 0; i < 5; i++) { const hx = wrap(i * 220 - state.scroll * 0.1, 1100) - 150; ctx.fillStyle = cc[i % 3]; ctx.beginPath(); ctx.arc(hx, GROUND, 100 + (i % 3) * 20, Math.PI, 0); ctx.fill(); }
    const lc = ['#EF4444', '#22C55E', '#3B82F6', '#EAB308'];
    for (let i = 0; i < 6; i++) {
        const lx = wrap(i * 160 - state.scroll * 0.25, 960) - 80;
        ctx.fillStyle = '#FFF'; ctx.fillRect(lx + 8, GROUND - 75, 4, 75);
        ctx.fillStyle = lc[i % 4]; ctx.beginPath(); ctx.arc(lx + 10, GROUND - 80, 15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx + 10, GROUND - 80, 8, 0, Math.PI * 1.5); ctx.stroke();
    }
    ctx.fillStyle = '#FF69B4'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#FF1493'; for (let i = 0; i < 20; i++) { const sx = wrap(i * 50 - state.scroll, 1000) - 50; ctx.fillRect(sx, GROUND, 25, H - GROUND); }
}

function bgCity(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#1E293B');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, GROUND);
    ctx.fillStyle = '#FFF';
    for (let i = 0; i < 40; i++) {
        const sx = (i * 73 + 17) % W, sy = (i * 47 + 11) % (GROUND - 100);
        ctx.globalAlpha = Math.sin(state.frame * 0.05 + i) * 0.4 + 0.5; ctx.fillRect(sx, sy, 2, 2);
    } ctx.globalAlpha = 1;
    ctx.fillStyle = '#FEF9C3'; ctx.beginPath(); ctx.arc(700, 60, 30, 0, Math.PI * 2); ctx.fill();
    const bh = [120, 180, 90, 150, 200, 110, 170, 130, 160, 190];
    for (let i = 0; i < 10; i++) {
        const bx = wrap(i * 100 - state.scroll * 0.08, 1000) - 100, h = bh[i];
        ctx.fillStyle = '#1E293B'; ctx.fillRect(bx, GROUND - h, 70, h); ctx.fillStyle = '#FDE68A';
        for (let r = 0; r < Math.floor(h / 25); r++)for (let c = 0; c < 3; c++)
            if (Math.sin(i * 7 + r * 3 + c * 5 + state.frame * 0.02) > 0) ctx.fillRect(bx + 10 + c * 18, GROUND - h + 10 + r * 25, 10, 14);
    }
    for (let i = 0; i < 6; i++) {
        const bx = wrap(i * 160 - state.scroll * 0.2, 960) - 100, h = 80 + (i % 4) * 30;
        ctx.fillStyle = '#334155'; ctx.fillRect(bx, GROUND - h, 100, h); ctx.fillStyle = '#FBBF24';
        for (let r = 0; r < Math.floor(h / 20); r++)for (let c = 0; c < 4; c++)
            if (Math.sin(i * 11 + r * 7 + c * 3) > -0.3) ctx.fillRect(bx + 8 + c * 22, GROUND - h + 8 + r * 20, 12, 10);
    }
    ctx.fillStyle = '#64748B'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#94A3B8'; for (let i = 0; i < 15; i++) { const sx = wrap(i * 60 - state.scroll, 900) - 30; ctx.fillRect(sx, GROUND + 2, 50, 2); }
}

export function drawBg(ctx) {
    const t = LEVELS[state.lvl].theme;
    if (t === 'forest') bgForest(ctx); else if (t === 'candy') bgCandy(ctx); else bgCity(ctx);
}
