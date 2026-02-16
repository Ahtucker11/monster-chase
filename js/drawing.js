export function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

export function cloud(ctx, x, y, s) {
    ctx.beginPath(); ctx.arc(x, y, 20 * s, 0, Math.PI * 2); ctx.arc(x + 18 * s, y - 12 * s, 17 * s, 0, Math.PI * 2);
    ctx.arc(x + 36 * s, y - 4 * s, 21 * s, 0, Math.PI * 2); ctx.arc(x + 18 * s, y + 8 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
}
