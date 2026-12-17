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

const titleOf = (cat, name) =>
  read('components', cat.dir, name, 'script.js')
    .match(/\btitle:\s*'((?:[^'\\]|\\.)*)'/)[1]
    .replace(/\\'/g, "'");
// Expected numbering: categories in order, folders in order, counting from 1
const expected = [];
for (const cat of cats)
  for (const name of items(cat).sort()) expected.push({ cat, name, n: expected.length + 1 });

for (const reduce of [false, true]) {
  for (const cat of used) {
    test(`${cat.name}${reduce ? ' with reduced motion' : ''}: every card starts and responds with no script errors`, async (t) => {
      const { w, d, errors, showAll } = load(read('categories', `${cat.key}.html`), { reduce });
      t.after(() => w.close());
      await sleep(50);
      assert.equal(d.querySelectorAll('.card').length, count(cat));
      showAll();
      await sleep(100);
      for (const st of d.querySelectorAll('.stage')) {
        assert.ok(st.children.length, `${st.parentElement.id} rendered nothing`);
        poke(w, st);
      }
      await sleep(reduce ? 1500 : 3000);
      assert.deepEqual(errors, []);
    });
  }
}

test('each category page shows its own designs, in folder order, with the right numbers', async (t) => {
  for (const cat of used) {
    const { w, d } = load(read('categories', `${cat.key}.html`));
    t.after(() => w.close());
    const shown = [...d.querySelectorAll('.card')].map((c) => [
      c.id,
      c.querySelector('h3').textContent,
    ]);
    const want = expected
      .filter((e) => e.cat === cat)
      .map((e) => [`i${e.n}`, titleOf(cat, e.name)]);
    assert.deepEqual(shown, want, cat.name);
  }
});

test('categories with no designs yet get no page and no tile, and nothing stale is left behind', async (t) => {
  const pages = readdirSync(join(root, 'categories')).sort();
  assert.deepEqual(pages, used.map((c) => `${c.key}.html`).sort());
  const { w, d } = load(read('index.html'));
  t.after(() => w.close());
  const tiles = [...d.querySelectorAll('.tile .go')].map((a) => a.getAttribute('href'));
  assert.deepEqual(
    tiles,
    used.map((c) => `categories/${c.key}.html`),
  );
});

test('the home search index and CATALOG.md list every design exactly once', async () => {
  const html = read('index.html');
  const search = JSON.parse(html.match(/const SEARCH = (\[.*?\]);/s)[1]);
  assert.deepEqual(
    search.map(([n, title]) => [n, title]),
    expected.map((e) => [e.n, titleOf(e.cat, e.name)]),
  );
  const catalog = read('CATALOG.md');
  for (const e of expected) {
    const line = `- **${e.n}. ${titleOf(e.cat, e.name)}**:`;
    assert.equal(catalog.split(line).length - 1, 1, `CATALOG.md entry for ${e.cat.dir}/${e.name}`);
    assert.ok(
      catalog.includes(`\`components/${e.cat.dir}/${e.name}/\``),
      `CATALOG.md path for ${e.name}`,
    );
  }
});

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

test('the home checkout is built from live pieces that link to their own cards', async (t) => {
  const { w, d, errors } = load(read('index.html'));
  t.after(() => w.close());
  await sleep(50);
  const parts = [...d.querySelectorAll('.app [data-part]')];
  assert.ok(parts.length >= 5);
  for (const p of parts) {
    assert.ok(p.querySelector('.slot').children.length, `${p.dataset.part} rendered nothing`);
    assert.match(p.querySelector('.src').getAttribute('href'), /^categories\/[\w-]+\.html#i\d+$/);
    poke(w, p.querySelector('.slot'));
  }
  await sleep(1500);
  assert.deepEqual(errors, []);
});

test('the home page loads no font or script from another site', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /<link[^>]+https?:/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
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

test('the working demo screen starts every piece and rings the bell when Maya replies', async (t) => {
  const { w, d, errors } = load(read('app.html'));
  t.after(() => w.close());
  await sleep(50);
  const slots = [...d.querySelectorAll('[data-part] .slot')];
  assert.ok(slots.length >= 6);
  assert.deepEqual(
    slots.filter((s) => !s.children.length).map((s) => s.closest('[data-part]').dataset.part),
    [],
  );
  const tx = d.querySelector('.chat-composer .tx');
  tx.value = 'Booked the morning train';
  d.querySelector('.chat-composer .cp').dispatchEvent(new w.Event('submit', { cancelable: true }));
  await sleep(3200);
  assert.equal(d.querySelector('.ws-bell .k').hasAttribute('data-has'), true);
  assert.deepEqual(errors, []);
});

test('every piece the demo screen names links to its own card', () => {
  const html = read('app.html');
  const parts = [...html.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]);
  for (const p of parts) assert.ok(existsSync(join(root, 'components', p, 'script.js')), p);
  assert.doesNotMatch(html, /href="#part:/);
});
