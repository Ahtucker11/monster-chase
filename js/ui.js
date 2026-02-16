import { W, H, LEVELS, TABS, TAB_ICONS, CUST, GROUND, MON_W, MON_H } from './constants.js';
import { state } from './state.js';
import { rr } from './drawing.js';
import { drawMonsterAt, drawOptionPreview } from './monster.js';
import { inRect, wrap } from './utils.js';

export function drawHUD(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(ctx, 10, 10, 160, 36, 10); ctx.fill();
    ctx.fillStyle = '#FFD700'; ctx.beginPath(); ctx.arc(32, 28, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 10px Arial'; ctx.textAlign = 'center'; ctx.fillText('$', 32, 31);
    ctx.font = 'bold 18px Arial'; ctx.textAlign = 'left'; ctx.fillText('' + (state.totalScore + state.lvlScore), 50, 34);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; const name = LEVELS[state.lvl].name; ctx.font = 'bold 14px Arial'; const tw = ctx.measureText(name).width;
    rr(ctx, W / 2 - tw / 2 - 12, 10, tw + 24, 28, 8); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.fillText(name, W / 2, 30);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, W - 210, 10, 200, 12, 6); ctx.fill();
    const prog = Math.min(state.scroll / (LEVELS[state.lvl].length - 130), 1);
    ctx.fillStyle = '#22C55E'; rr(ctx, W - 210, 10, 200 * prog, 12, 6); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = '10px Arial'; ctx.textAlign = 'right'; ctx.fillText(Math.floor(prog * 100) + '%', W - 10, 34);
}

export function drawTitle(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#4C1D95'); g.addColorStop(1, '#7C3AED');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FFF';
    for (let i = 0; i < 60; i++) {
        const sx = (i * 67 + 31) % W, sy = (i * 43 + 17) % H;
        ctx.globalAlpha = Math.sin(state.frame * 0.06 + i) * 0.4 + 0.5; ctx.fillRect(sx, sy, 2, 2);
    } ctx.globalAlpha = 1;
    const tb = Math.sin(state.frame * 0.06) * 8;
    ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 52px Arial'; ctx.textAlign = 'center';
    ctx.fillText('MONSTER CHASE!', W / 2, 120 + tb);
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2; ctx.strokeText('MONSTER CHASE!', W / 2, 120 + tb);

    const my = 175 + Math.sin(state.frame * 0.08) * 10;
    drawMonsterAt(ctx, W / 2 - MON_W / 2, my, MON_W, MON_H, state.frame, 'idle', 1);

    const lvlColors = [['#22C55E', '#16A34A'], ['#EC4899', '#DB2777'], ['#3B82F6', '#2563EB']];
    const lvlEmoji = ['\u{1F333}', '\u{1F36D}', '\u{1F3D9}'];
    const lbw = 150, lbh = 46, lbgap = 12, lbTotal = LEVELS.length * (lbw + lbgap) - lbgap;
    const lbStartX = (W - lbTotal) / 2;
    for (let i = 0; i < LEVELS.length; i++) {
        const bx = lbStartX + i * (lbw + lbgap), by = 300;
        const hov = inRect(state.input.mouseX, state.input.mouseY, bx, by, lbw, lbh);
        ctx.fillStyle = hov ? lvlColors[i][1] : lvlColors[i][0]; rr(ctx, bx, by, lbw, lbh, 10); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center';
        ctx.fillText(lvlEmoji[i] + ' ' + (i + 1) + '. ' + LEVELS[i].name, bx + lbw / 2, by + 29);
    }

    const cbx = W / 2 - 65, cby = 360, cbw = 130, cbh = 42;
    const chov = inRect(state.input.mouseX, state.input.mouseY, cbx, cby, cbw, cbh);
    ctx.fillStyle = chov ? '#7C3AED' : '#8B5CF6'; rr(ctx, cbx, cby, cbw, cbh, 10); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 16px Arial'; ctx.textAlign = 'center'; ctx.fillText('Customize', cbx + cbw / 2, cby + 27);

    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, W / 2 - 55, 412, 110, 24, 8); ctx.fill();
    ctx.fillStyle = '#FFD700'; ctx.beginPath(); ctx.arc(W / 2 - 30, 424, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'left'; ctx.fillText(state.save.coins + ' coins', W / 2 - 18, 429);

    ctx.fillStyle = '#C4B5FD'; ctx.font = '12px Arial'; ctx.textAlign = 'center';
    ctx.fillText('\u2B06 Jump / Double Jump    \u2B07 Duck', W / 2, 447);
}

export function drawCustomize(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1E1B4B'); g.addColorStop(1, '#4C1D95');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Back button
    const bhov = inRect(state.input.mouseX, state.input.mouseY, 15, 10, 80, 32);
    ctx.fillStyle = bhov ? '#6D28D9' : '#5B21B6'; rr(ctx, 15, 10, 80, 32, 8); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 14px Arial'; ctx.textAlign = 'center'; ctx.fillText('\u2190 Back', 55, 31);

    ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 22px Arial'; ctx.textAlign = 'center'; ctx.fillText('CUSTOMIZE YOUR MONSTER!', W / 2, 32);

    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, W - 130, 10, 120, 32, 8); ctx.fill();
    ctx.fillStyle = '#FFD700'; ctx.beginPath(); ctx.arc(W - 110, 26, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 8px Arial'; ctx.textAlign = 'center'; ctx.fillText('$', W - 110, 29);
    ctx.font = 'bold 16px Arial'; ctx.textAlign = 'left'; ctx.fillText(state.save.coins + '', W - 96, 31);

    const tabW = 90, tabGap = 10, tabStartX = (W - TABS.length * (tabW + tabGap) + tabGap) / 2;
    for (let i = 0; i < TABS.length; i++) {
        const tx = tabStartX + i * (tabW + tabGap);
        const active = i === state.customTab;
        const hov = inRect(state.input.mouseX, state.input.mouseY, tx, 52, tabW, 38);
        ctx.fillStyle = active ? '#7C3AED' : hov ? '#5B21B6' : '#3B0764'; rr(ctx, tx, 52, tabW, 38, 8); ctx.fill();
        if (active) { ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2; ctx.stroke(); }
        ctx.fillStyle = active ? '#FFF' : '#C4B5FD'; ctx.font = 'bold 14px Arial'; ctx.textAlign = 'center';
        ctx.fillText(TAB_ICONS[i], tx + tabW / 2, 77);
    }

    ctx.save();
    const prevCX = W / 2, prevCY = 255, prevScale = 1.6;
    ctx.fillStyle = '#3B0764'; ctx.beginPath();
    ctx.ellipse(prevCX, prevCY + 35, 50, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(prevCX, prevCY); ctx.scale(prevScale, prevScale);
    drawMonsterAt(ctx, -MON_W / 2, -MON_H, MON_W, MON_H, state.frame, 'idle', 1);
    ctx.restore();

    const cat = TABS[state.customTab];
    const items = CUST[cat];
    const optR = 26, optGap = 14;
    const totalOW = items.length * (optR * 2 + optGap) - optGap;
    const startOX = (W - totalOW) / 2 + optR;
    const optY = 395;

    ctx.fillStyle = '#C4B5FD'; ctx.font = '14px Arial'; ctx.textAlign = 'center';
    ctx.fillText('Tap to select or buy:', W / 2, 360);

    for (let i = 0; i < items.length; i++) {
        const ox = startOX + i * (optR * 2 + optGap);
        const item = items[i];
        const owned = state.save.unlocked[cat].includes(item.id);
        const selected = state.save.selected[cat] === item.id;
        const hov2 = Math.hypot(state.input.mouseX - ox, state.input.mouseY - optY) < optR + 4;

        ctx.fillStyle = hov2 ? '#5B21B6' : '#3B0764'; ctx.beginPath(); ctx.arc(ox, optY, optR + 3, 0, Math.PI * 2); ctx.fill();
        if (selected) { ctx.strokeStyle = '#22C55E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox, optY, optR + 4, 0, Math.PI * 2); ctx.stroke(); }

        drawOptionPreview(ctx, ox, optY, cat, item, optR - 4);

        if (!owned) {
            ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.arc(ox, optY, optR, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFD700'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(item.cost + '', ox, optY + 1);
            ctx.fillStyle = '#FFD700'; ctx.beginPath(); ctx.arc(ox, optY - 12, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.font = 'bold 5px Arial'; ctx.fillText('$', ox, optY - 11);
            ctx.textBaseline = 'alphabetic';
        }
        if (selected && owned) {
            ctx.fillStyle = '#22C55E'; ctx.font = 'bold 16px Arial'; ctx.textAlign = 'center'; ctx.fillText('\u2713', ox, optY + optR + 14);
        }
    }

    for (let i = 0; i < items.length; i++) {
        const ox = startOX + i * (optR * 2 + optGap);
        if (Math.hypot(state.input.mouseX - ox, state.input.mouseY - optY) < optR + 4) {
            const item = items[i];
            const nm = item.name || item.id;
            ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.fillText(nm, W / 2, 345);
            break;
        }
    }

    if (state.flashTimer > 0) {
        ctx.globalAlpha = Math.min(state.flashTimer / 30, 1);
        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 18px Arial'; ctx.textAlign = 'center'; ctx.fillText(state.flashMsg, W / 2, 315);
        ctx.globalAlpha = 1;
    }
}

export function drawLevelComplete(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) {
        const cx2 = wrap(i * 47 + state.frame * 2, W), cy2 = wrap(i * 31 + state.frame * 3, H);
        ctx.fillStyle = ['#EF4444', '#3B82F6', '#22C55E', '#EAB308', '#EC4899', '#8B5CF6'][i % 6]; ctx.fillRect(cx2, cy2, 6, 6);
    }
    ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 48px Arial'; ctx.textAlign = 'center'; ctx.fillText('YOU WIN!', W / 2, 140);
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2; ctx.strokeText('YOU WIN!', W / 2, 140);
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 22px Arial'; ctx.fillText('Coins earned: +' + state.lvlScore, W / 2, 200);
    ctx.fillText('Total score: ' + (state.totalScore + state.lvlScore), W / 2, 235);
    ctx.fillStyle = '#22C55E'; rr(ctx, W / 2 - 90, 280, 180, 50, 12); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.font = 'bold 22px Arial';
    ctx.fillText('Back to Menu \u2190', W / 2, 312);
    ctx.fillStyle = '#C4B5FD'; ctx.font = '16px Arial'; ctx.fillText('Press any key or click', W / 2, 365);
}

export function drawGameOver(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#EF4444'; ctx.font = 'bold 48px Arial'; ctx.textAlign = 'center'; ctx.fillText('OH NO!', W / 2, 140);
    ctx.fillStyle = '#FFF'; ctx.font = '22px Arial'; ctx.fillText('The laser wall got you!', W / 2, 190);
    ctx.fillStyle = '#EF4444'; rr(ctx, W / 2 - 90, 240, 180, 50, 12); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.font = 'bold 22px Arial'; ctx.fillText('Try Again \u21BA', W / 2, 272);
    ctx.fillStyle = '#C4B5FD'; ctx.font = '16px Arial'; ctx.fillText('Press any key or click', W / 2, 330);
}

export function drawChampion(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7C3AED'); g.addColorStop(1, '#4C1D95');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 80; i++) {
        const cx2 = wrap(i * 37 + state.frame * 1.5, W), cy2 = wrap(i * 53 + state.frame * 2, H);
        ctx.fillStyle = ['#EF4444', '#3B82F6', '#22C55E', '#EAB308', '#EC4899', '#8B5CF6', '#FFF'][i % 7];
        ctx.save(); ctx.translate(cx2, cy2); ctx.rotate(state.frame * 0.02 + i); ctx.fillRect(-4, -4, 8, 8); ctx.restore();
    }
    ctx.fillStyle = '#FDE68A'; ctx.font = '60px Arial'; ctx.textAlign = 'center'; ctx.fillText('\u2B50', W / 2, 90);
    ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 40px Arial'; ctx.fillText("YOU'RE A MONSTER", W / 2, 160); ctx.fillText('CHAMPION!', W / 2, 210);
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 22px Arial'; ctx.fillText('Final Score: ' + (state.totalScore + state.lvlScore), W / 2, 270);
    ctx.fillStyle = '#8B5CF6'; rr(ctx, W / 2 - 90, 300, 180, 50, 12); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.font = 'bold 22px Arial'; ctx.fillText('Play Again! \u2B50', W / 2, 332);
    ctx.fillStyle = '#C4B5FD'; ctx.font = '16px Arial'; ctx.fillText('Press any key or click', W / 2, 385);
}
