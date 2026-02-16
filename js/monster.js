import { CUST } from './constants.js';
import { state } from './state.js';
import { rr } from './drawing.js';

export function getBodyColors() {
    const b = CUST.body.find(c => c.id === state.save.selected.body);
    if (b.color === 'rainbow') {
        const h = (state.frame * 2) % 360;
        return { main: `hsl(${h},70%,60%)`, light: `hsl(${h},70%,80%)`, dark: `hsl(${h},70%,45%)` };
    }
    return { main: b.color, light: b.light, dark: b.dark };
}

export function getShoeColor() {
    const s = CUST.shoes.find(c => c.id === state.save.selected.shoes);
    if (s.color === 'rainbow') { const h = (state.frame * 3 + 120) % 360; return `hsl(${h},80%,55%)`; }
    return s.color;
}

export function drawMonsterAt(ctx, x, y, w, h, f, mstate, scale) {
    const bc = getBodyColors();
    const sc = getShoeColor();
    const eyeStyle = state.save.selected.eyes;
    const mouthStyle = state.save.selected.mouth;
    const hatStyle = state.save.selected.hat;

    ctx.save();
    if (scale !== 1) {
        ctx.translate(x + w * scale / 2, y + h * scale);
        ctx.scale(scale, scale);
        ctx.translate(-(x + w / 2), -(y + h));
    }

    const bounce = (mstate === 'run') ? Math.sin(f * 0.35) * 2.5 : 0;
    const dy = y + bounce;
    let sx2 = 1, sy2 = 1;
    if (mstate === 'jump') { sx2 = 0.9; sy2 = 1.1; }
    if (mstate === 'duck') { sx2 = 1.25; sy2 = 0.65; }
    const cx = x + w / 2, cy2 = dy + h;
    ctx.translate(cx, cy2); ctx.scale(sx2, sy2); ctx.translate(-cx, -cy2);

    // Legs
    const la = (mstate === 'run' || mstate === 'idle' || mstate === 'duck') ? Math.sin(f * 0.35) * 10 : 0, ly = dy + h - 5;
    ctx.fillStyle = bc.dark;
    rr(ctx, x + w * 0.2 + la - 5, ly, 14, 16, 5); ctx.fill();
    ctx.fillStyle = sc; ctx.beginPath(); ctx.ellipse(x + w * 0.2 + la + 2, ly + 16, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = bc.dark;
    rr(ctx, x + w * 0.6 - la - 5, ly, 14, 16, 5); ctx.fill();
    ctx.fillStyle = sc; ctx.beginPath(); ctx.ellipse(x + w * 0.6 - la + 2, ly + 16, 9, 5, 0, 0, Math.PI * 2); ctx.fill();

    // Body
    ctx.fillStyle = bc.main; rr(ctx, x, dy, w, h, 18); ctx.fill();
    ctx.fillStyle = bc.light; ctx.beginPath(); ctx.ellipse(cx, dy + h * 0.6, w * 0.28, h * 0.25, 0, 0, Math.PI * 2); ctx.fill();

    // Arms
    const aw = (mstate === 'run' || mstate === 'idle') ? Math.sin(f * 0.35) * 0.4 : 0.2;
    ctx.save(); ctx.translate(x + 3, dy + h * 0.35); ctx.rotate(-aw - 0.3); ctx.fillStyle = bc.main; rr(ctx, -14, -5, 14, 12, 5); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(x + w - 3, dy + h * 0.35); ctx.rotate(aw + 0.3); ctx.fillStyle = bc.main; rr(ctx, 0, -5, 14, 12, 5); ctx.fill(); ctx.restore();

    drawHat(ctx, hatStyle, cx, dy, w, f, x);
    const ey = dy + h * 0.28, pb = Math.sin(f * 0.12) * 1.5;
    drawEyes(ctx, eyeStyle, x, w, ey, pb);
    drawMouth(ctx, mouthStyle, mstate, cx, dy, w, h, f);

    // Shield Effect
    if (state.mon.shield) {
        ctx.save();
        ctx.globalAlpha = 0.4 + Math.sin(f * 0.2) * 0.1;
        ctx.strokeStyle = '#60A5FA';
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
        ctx.beginPath();
        ctx.arc(cx, dy + h / 2, Math.max(w, h) * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}

function drawHat(ctx, style, cx, dy, w, f, bx) {
    const hx = cx, hy = dy - 10;
    if (style === 'horns') {
        ctx.fillStyle = '#F97316';
        ctx.beginPath(); ctx.moveTo(bx + w * 0.22, dy + 6); ctx.lineTo(bx + w * 0.28, dy - 14); ctx.lineTo(bx + w * 0.34, dy + 6); ctx.fill();
        ctx.beginPath(); ctx.moveTo(bx + w * 0.66, dy + 6); ctx.lineTo(bx + w * 0.72, dy - 14); ctx.lineTo(bx + w * 0.78, dy + 6); ctx.fill();
    } else if (style === 'crown') {
        ctx.fillStyle = '#EAB308';
        ctx.beginPath(); ctx.moveTo(hx - 16, hy); ctx.lineTo(hx - 18, hy - 18); ctx.lineTo(hx - 10, hy - 10);
        ctx.lineTo(hx, hy - 22); ctx.lineTo(hx + 10, hy - 10); ctx.lineTo(hx + 18, hy - 18); ctx.lineTo(hx + 16, hy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FDE68A'; ctx.fillRect(hx - 16, hy - 2, 32, 5);
        ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(hx - 8, hy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3B82F6'; ctx.beginPath(); ctx.arc(hx + 8, hy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(hx, hy - 1, 3, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'party') {
        ctx.fillStyle = '#EC4899';
        ctx.beginPath(); ctx.moveTo(hx, hy - 30); ctx.lineTo(hx - 14, hy + 2); ctx.lineTo(hx + 14, hy + 2); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#EAB308'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(hx - 5, hy - 5); ctx.lineTo(hx - 2, hy - 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(hx + 5, hy - 5); ctx.lineTo(hx + 2, hy - 18); ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(hx, hy - 30, 5, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'cowboy') {
        ctx.fillStyle = '#92400E';
        ctx.beginPath(); ctx.ellipse(hx, hy + 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
        rr(ctx, hx - 12, hy - 14, 24, 16, 4); ctx.fill();
        ctx.fillStyle = '#78350F'; rr(ctx, hx - 12, hy - 14, 24, 5, 2); ctx.fill();
        ctx.fillStyle = '#EAB308'; ctx.fillRect(hx - 12, hy - 4, 24, 3);
    } else if (style === 'propeller') {
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath(); ctx.arc(hx, hy, 16, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#2563EB'; ctx.fillRect(hx - 18, hy - 2, 36, 5);
        ctx.save(); ctx.translate(hx, hy - 14); ctx.rotate(f * 0.15);
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.ellipse(-10, 0, 10, 3, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(10, 0, 10, 3, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EAB308'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
}

function drawEyes(ctx, style, x, w, ey, pb) {
    if (style === 'normal') {
        const er = w * 0.17, pr = er * 0.55;
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.32, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.32 + 2 + pb, ey + 1, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.32 + 4 + pb, ey - 3, pr * 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.68, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.68 + 2 + pb, ey + 1, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.68 + 4 + pb, ey - 3, pr * 0.3, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'big') {
        const er = w * 0.22, pr = er * 0.45;
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.3, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.3 + 2 + pb, ey + 2, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.3 + 4 + pb, ey - 3, pr * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + w * 0.3 + 1 + pb, ey - 1, pr * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.7, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.7 + 2 + pb, ey + 2, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.7 + 4 + pb, ey - 3, pr * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + w * 0.7 + 1 + pb, ey - 1, pr * 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'angry') {
        const er = w * 0.17, pr = er * 0.55;
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.32, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.32 + 2 + pb, ey + 1, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.68, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.68 + 2 + pb, ey + 1, pr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x + w * 0.18, ey - er - 4); ctx.lineTo(x + w * 0.42, ey - er + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + w * 0.82, ey - er - 4); ctx.lineTo(x + w * 0.58, ey - er + 2); ctx.stroke();
    } else if (style === 'cyclops') {
        const er = w * 0.28, pr = er * 0.45;
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.5, ey, er, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(x + w * 0.5 + 2 + pb, ey + 1, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x + w * 0.5 + 5 + pb, ey - 4, pr * 0.35, 0, Math.PI * 2); ctx.fill();
    }
}

function drawMouth(ctx, style, mstate, cx, dy, w, h, f) {
    if (mstate === 'hit') {
        ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.arc(cx, dy + h * 0.58, w * 0.15, 0.2 * Math.PI, 0.8 * Math.PI, true); ctx.stroke(); return;
    }
    if (style === 'smile') {
        if (mstate === 'jump') {
            ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.ellipse(cx, dy + h * 0.55, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#BE185D'; ctx.beginPath(); ctx.ellipse(cx, dy + h * 0.55, 4, 5, 0, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.5; ctx.beginPath();
            ctx.arc(cx, dy + h * 0.45, w * 0.22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
            ctx.fillStyle = '#FFF'; ctx.fillRect(cx - 6, dy + h * 0.52, 5, 5); ctx.fillRect(cx + 1, dy + h * 0.52, 5, 5);
        }
    } else if (style === 'tongue') {
        ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.arc(cx, dy + h * 0.45, w * 0.22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.fillStyle = '#F472B6'; ctx.beginPath();
        ctx.ellipse(cx, dy + h * 0.58, 6, 8 + Math.sin(f * 0.1) * 2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.moveTo(cx, dy + h * 0.55); ctx.lineTo(cx, dy + h * 0.65); ctx.lineWidth = 1; ctx.stroke();
    } else if (style === 'ooh') {
        ctx.fillStyle = '#EC4899'; ctx.beginPath();
        ctx.ellipse(cx, dy + h * 0.54, 8 + Math.sin(f * 0.08) * 2, 10 + Math.cos(f * 0.08) * 2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#BE185D'; ctx.beginPath();
        ctx.ellipse(cx, dy + h * 0.54, 5, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'fangs') {
        ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.arc(cx, dy + h * 0.45, w * 0.22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.fillStyle = '#FFF';
        ctx.beginPath(); ctx.moveTo(cx - 5, dy + h * 0.51); ctx.lineTo(cx - 3, dy + h * 0.62); ctx.lineTo(cx - 1, dy + h * 0.51); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx + 1, dy + h * 0.51); ctx.lineTo(cx + 3, dy + h * 0.62); ctx.lineTo(cx + 5, dy + h * 0.51); ctx.fill();
    }
}

export function drawOptionPreview(ctx, cx, cy, cat, item, r) {
    const frame = state.frame;
    if (cat === 'body') {
        if (item.color === 'rainbow') {
            for (let i = 0; i < 6; i++) {
                ctx.fillStyle = `hsl(${i * 60 + frame * 2},70%,60%)`;
                ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, i * Math.PI / 3, (i + 1) * Math.PI / 3); ctx.fill();
            }
        } else { ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); }
    } else if (cat === 'eyes') {
        ctx.fillStyle = '#2D1B69'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        if (item.id === 'normal') {
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx - 5, cy, 5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, cy, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(cx - 4, cy, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 6, cy, 2.5, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'big') {
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx - 5, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, cy, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(cx - 4, cy, 3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 6, cy, 3, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx - 3, cy - 2, 1.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 7, cy - 2, 1.5, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'angry') {
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx - 5, cy + 1, 5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 5, cy + 1, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(cx - 4, cy + 1, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(cx + 6, cy + 1, 2.5, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(cx - 10, cy - 6); ctx.lineTo(cx - 1, cy - 3); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx + 10, cy - 6); ctx.lineTo(cx + 1, cy - 3); ctx.stroke();
        } else if (item.id === 'cyclops') {
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(cx + 1, cy, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(cx + 2, cy - 2, 1.5, 0, Math.PI * 2); ctx.fill();
        }
    } else if (cat === 'mouth') {
        ctx.fillStyle = '#2D1B69'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        if (item.id === 'smile') {
            ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy - 2, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
            ctx.fillStyle = '#FFF'; ctx.fillRect(cx - 4, cy + 2, 3, 3); ctx.fillRect(cx + 1, cy + 2, 3, 3);
        } else if (item.id === 'tongue') {
            ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy - 2, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
            ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 4, 5, 0, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'ooh') {
            ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.ellipse(cx, cy, 6, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#BE185D'; ctx.beginPath(); ctx.ellipse(cx, cy, 4, 5, 0, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'fangs') {
            ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy - 2, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
            ctx.fillStyle = '#FFF';
            ctx.beginPath(); ctx.moveTo(cx - 5, cy + 1); ctx.lineTo(cx - 3, cy + 8); ctx.lineTo(cx - 1, cy + 1); ctx.fill();
            ctx.beginPath(); ctx.moveTo(cx + 1, cy + 1); ctx.lineTo(cx + 3, cy + 8); ctx.lineTo(cx + 5, cy + 1); ctx.fill();
        }
    } else if (cat === 'hat') {
        ctx.fillStyle = '#2D1B69'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        if (item.id === 'horns') {
            ctx.fillStyle = '#F97316';
            ctx.beginPath(); ctx.moveTo(cx - 8, cy + 4); ctx.lineTo(cx - 5, cy - 8); ctx.lineTo(cx - 2, cy + 4); ctx.fill();
            ctx.beginPath(); ctx.moveTo(cx + 2, cy + 4); ctx.lineTo(cx + 5, cy - 8); ctx.lineTo(cx + 8, cy + 4); ctx.fill();
        } else if (item.id === 'crown') {
            ctx.fillStyle = '#EAB308'; ctx.beginPath(); ctx.moveTo(cx - 10, cy + 4); ctx.lineTo(cx - 12, cy - 8); ctx.lineTo(cx - 5, cy - 2);
            ctx.lineTo(cx, cy - 12); ctx.lineTo(cx + 5, cy - 2); ctx.lineTo(cx + 12, cy - 8); ctx.lineTo(cx + 10, cy + 4); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(cx, cy, 2, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'party') {
            ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.moveTo(cx, cy - 12); ctx.lineTo(cx - 10, cy + 6); ctx.lineTo(cx + 10, cy + 6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(cx, cy - 12, 3, 0, Math.PI * 2); ctx.fill();
        } else if (item.id === 'cowboy') {
            ctx.fillStyle = '#92400E'; ctx.beginPath(); ctx.ellipse(cx, cy + 3, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
            rr(ctx, cx - 8, cy - 8, 16, 11, 3); ctx.fill(); ctx.fillStyle = '#EAB308'; ctx.fillRect(cx - 8, cy - 1, 16, 2);
        } else if (item.id === 'propeller') {
            ctx.fillStyle = '#3B82F6'; ctx.beginPath(); ctx.arc(cx, cy + 2, 10, Math.PI, 0); ctx.fill();
            ctx.fillRect(cx - 12, cy, 24, 4);
            ctx.save(); ctx.translate(cx, cy - 6); ctx.rotate(frame * 0.15);
            ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.ellipse(-6, 0, 6, 2, 0.2, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(6, 0, 6, 2, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
    } else if (cat === 'shoes') {
        ctx.fillStyle = '#2D1B69'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        let col;
        if (item.color === 'rainbow') { col = `hsl(${(frame * 3) % 360},80%,55%)`; } else { col = item.color; }
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(cx - 6, cy, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 6, cy, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
}
