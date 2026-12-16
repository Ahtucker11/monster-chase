const assert = require('node:assert/strict');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { chromium } = require('playwright');

const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

test('finish a course, bank coins once and reload the wallet', async t => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  // Drive the real game at a predictable speed, independent of the test machine.
  await page.addInitScript(() => {
    let next, now = 0;
    window.requestAnimationFrame = callback => { next = callback; };
    window.advance = count => {
      for (let i = 0; i < count; i++) next(now += 16.667);
    };
    // A repeatable course of rocks spaced 380 pixels apart.
    Math.random = () => 0;
  });
  await page.goto(url);
  const box = await page.locator('canvas').boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 390);
  const step = frames => page.evaluate(n => advance(n), frames);

  await step(1);
  await page.keyboard.press('Digit1');
  await page.keyboard.press('Escape');
  await step(2000);
  assert.equal(await page.evaluate(() => localStorage.getItem('monster-chase-save')), null);
  await page.keyboard.press('Escape');
  let frame = 0;
  for (let x = 550; x < 3450; x += 380) {
    const jumpAt = Math.floor((x - 185) / 3) - 8;
    await step(jumpAt - frame);
    await page.keyboard.press('ArrowUp');
    frame = jumpAt;
  }
  await step(240);
  const coins = () => page.evaluate(() => JSON.parse(localStorage.getItem('monster-chase-save')).coins);
  const reward = await coins();
  assert.ok(reward > 0);
  await step(100);
  assert.equal(await coins(), reward);
  await page.reload();
  assert.equal(await coins(), reward);
  // A course of trees. Start holding duck in the air and keep it held.
  await page.evaluate(() => { Math.random = () => 0.85; });
  await step(1);
  await page.keyboard.press('Digit1');
  await page.getByRole('button', { name: 'Jump' }).tap();
  await step(15);
  await page.keyboard.down('ArrowDown');
  await step(1250);
  await page.keyboard.up('ArrowDown');
  assert.ok(await coins() > reward);
  assert.deepEqual(errors, []);
});
