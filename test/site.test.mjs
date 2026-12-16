import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { load, poke, sleep } from './dom.mjs';

const root = join(import.meta.dirname, '..');
const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const cats = JSON.parse(read('src', 'categories.json')).map((c) => ({
  ...c,
  key: c.dir.replace(/^\d+-/, ''),
}));
const items = (cat) => {
  const dir = join(root, 'components', cat.dir);
  return existsSync(dir) ? readdirSync(dir) : []; // git keeps no empty folders
};
const count = (cat) => items(cat).length;
const used = cats.filter(count);
const total = cats.reduce((s, c) => s + count(c), 0);

for (const cat of used) {
  test(`${cat.name}: every card starts and responds with no script errors`, async (t) => {
    const { w, d, errors, showAll } = load(read('categories', `${cat.key}.html`));
    t.after(() => w.close());
    await sleep(50);
    assert.equal(d.querySelectorAll('.card').length, count(cat));
    showAll();
    await sleep(100);
    for (const st of d.querySelectorAll('.stage')) {
      assert.ok(st.children.length, `${st.parentElement.id} rendered nothing`);
      poke(w, st);
    }
    await sleep(3000);
    assert.deepEqual(errors, []);
  });
}

test('category filter by number shows only that card', async (t) => {
  const { w, d } = load(read('categories', `${used[0].key}.html`));
  t.after(() => w.close());
  await sleep(50);
  const q = d.getElementById('q');
  q.value = '3';
  q.dispatchEvent(new w.Event('input'));
  assert.deepEqual(
    [...d.querySelectorAll('.card:not([hidden])')].map((c) => c.id),
    ['i3'],
  );
});

test('home page lists every category and searches all components', async (t) => {
  const { w, d, errors } = load(read('index.html'));
  t.after(() => w.close());
  await sleep(50);
  assert.equal(d.querySelectorAll('.tile').length, used.length);
  const q = d.getElementById('q');
  q.value = String(total);
  q.dispatchEvent(new w.Event('input'));
  assert.equal(d.querySelectorAll('#hits li').length, 1);
  q.value = 'zzzzqq';
  q.dispatchEvent(new w.Event('input'));
  assert.equal(d.querySelectorAll('#hits li').length, 0);
  assert.match(d.getElementById('count').textContent, /Nothing matches/);
  q.value = '';
  q.dispatchEvent(new w.Event('input'));
  assert.equal(d.getElementById('cats').hidden, false);
  assert.deepEqual(errors, []);
});

test('every standalone demo page starts and responds with no script errors', async () => {
  const failures = [];
  for (const cat of cats) {
    for (const name of items(cat)) {
      const { w, d, errors } = load(read('components', cat.dir, name, 'demo.html'));
      await sleep(30);
      poke(w, d.querySelector('.stage'));
      await sleep(120);
      if (errors.length) failures.push(`${cat.dir}/${name}: ${errors[0].slice(0, 200)}`);
      w.close();
    }
  }
  assert.deepEqual(failures, []);
});
