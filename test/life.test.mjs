// A real click must never run the behaviour that exists only for the state chips and the tour.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { load, sleep } from './dom.mjs';

const root = join(import.meta.dirname, '..');
const page = (dir) => readFileSync(join(root, 'components', dir, 'demo.html'), 'utf8');

test('life() tells onState whether a state is held by a chip (demo) or by real use', async () => {
  const { w, d } = load(page('07-menus/000-menu'));
  await sleep(100);
  const seen = [];
  const el = d.createElement('div');
  d.body.append(el);
  const api = w.eval(
    `(el, seen) => life(el, { settle: {}, onState: (s, from, demo) => seen.push([s, demo]) })`,
  )(el, seen);
  api.set('loading');
  api.force('select');
  api.force(null);
  assert.deepEqual(
    JSON.parse(JSON.stringify(seen)).filter(([s]) => s == 'loading' || s == 'select'),
    [
      ['loading', false],
      ['select', true],
      ['loading', false], // releasing the chip returns to the real state
    ],
  );
});

test('room menu: clicking an option shows and ticks that option, not the next one', async () => {
  const { d } = load(page('07-menus/000-menu'));
  await sleep(150);
  const m = d.querySelector('.m');
  for (const name of ['Most liked', 'Oldest', 'Name A to Z']) {
    d.querySelector('.t').click();
    const o = [...m.querySelectorAll('.o')].find((x) => x.textContent.includes(name));
    o.click();
    await sleep(60);
    const ticked = [...m.querySelectorAll('.o')].filter(
      (x) => x.getAttribute('aria-checked') == 'true',
    );
    assert.deepEqual(
      ticked.map((x) => x.textContent.trim()),
      [o.textContent.trim()],
      `clicked ${name}`,
    );
    assert.ok(m.querySelector('.v1').textContent.includes(name), `shows ${name}`);
  }
});
