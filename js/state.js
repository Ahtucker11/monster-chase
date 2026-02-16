import { GROUND, MON_H } from './constants.js';

export const state = {
    current: 'title', // 'title', 'playing', 'customize', 'levelComplete', 'gameOver', 'champion'
    lvl: 0,
    totalScore: 0,
    lvlScore: 0,
    scroll: 0,
    laserX: -130,
    hitTimer: 0,
    frame: 0,
    shake: 0,
    obstacles: [],
    enemies: [],
    coins: [],
    particles: [],
    texts: [],
    customTab: 0,
    flashMsg: '',
    flashTimer: 0,
    mon: {
        y: GROUND - MON_H,
        vy: 0,
        jumping: false,
        dblJump: true,
        ducking: false,
        rf: 0,
        flash: 0,
        shield: false
    },
    magnetTimer: 0,
    save: {
        coins: 0,
        unlocked: { body: ['purple'], eyes: ['normal'], mouth: ['smile'], hat: ['horns'], shoes: ['red'] },
        selected: { body: 'purple', eyes: 'normal', mouth: 'smile', hat: 'horns', shoes: 'red' }
    },
    input: {
        upDown: false,
        mouseX: -1,
        mouseY: -1
    }
};

export function resetLevelState() {
    state.scroll = 0;
    state.lvlScore = 0;
    state.laserX = -130;
    state.hitTimer = 0;
    state.shake = 0;
    state.mon.y = GROUND - MON_H;
    state.mon.vy = 0;
    state.mon.jumping = false;
    state.mon.dblJump = true;
    state.mon.ducking = false;
    state.mon.rf = 0;
    state.mon.flash = 0;
    state.mon.shield = false;
    state.magnetTimer = 0;
    state.particles = [];
    state.enemies = [];
    state.texts = [];
    state.current = 'playing';
}
