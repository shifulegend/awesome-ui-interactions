// Static checks on the component folders themselves, before anything runs in a page.
// They only look at what exists: a category with no designs yet has no folder and is skipped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const cats = JSON.parse(read('src', 'categories.json'));
const folders = (cat) => {
  const dir = join(root, 'components', cat.dir);
  return existsSync(dir) ? readdirSync(dir).sort() : [];
};
const coreKeyframes = new Set(
  [...read('src', 'core.css').matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]),
);
const all = cats.flatMap((cat) =>
  folders(cat).map((name) => ({ cat, name, id: name.replace(/^\d+-/, '') })),
);

test('every folder under components belongs to a listed category', () => {
  const listed = new Set(cats.map((c) => c.dir));
  assert.deepEqual(
    readdirSync(join(root, 'components')).filter((d) => !listed.has(d)),
    [],
  );
});

test('every component folder is named NNN-slug and has its style, script and demo', () => {
  const bad = [];
  for (const { cat, name } of all) {
    if (!/^\d{3}-[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) bad.push(`${cat.dir}/${name}: folder name`);
    for (const f of ['style.css', 'script.js', 'demo.html'])
      if (!existsSync(join(root, 'components', cat.dir, name, f)))
        bad.push(`${cat.dir}/${name}: no ${f}`);
  }
  assert.deepEqual(bad, []);
});

test('every component registers itself once, under the id its folder names', () => {
  const bad = [];
  for (const { cat, name, id } of all) {
    const js = read('components', cat.dir, name, 'script.js');
    const ids = [...js.matchAll(/\bUI\.push\(\{\s*id:\s*'([^']+)'/g)].map((m) => m[1]);
    if (ids.length !== 1 || ids[0] !== id)
      bad.push(`${cat.dir}/${name}: registers ${ids.join(', ') || 'nothing'}`);
  }
  assert.deepEqual(bad, []);
});

// Split a selector list at its top-level commas: commas inside :is() or :has() don't count
const splitList = (sel) => {
  const out = [''];
  let d = 0;
  for (const ch of sel) {
    if (ch == '(') d++;
    else if (ch == ')') d--;
    if (ch == ',' && !d) out.push('');
    else out[out.length - 1] += ch;
  }
  return out;
};
test('every component styles only itself, so it can be copied without clashing', () => {
  const bad = [];
  for (const { cat, name, id } of all) {
    let css = read('components', cat.dir, name, 'style.css').replace(/\/\*[\s\S]*?\*\//g, '');
    const own = new RegExp(`\\.${id}(?:-[\\w-]+)?(?![\\w-])`); // .id or .id-part
    for (const [, k] of css.matchAll(/@keyframes\s+([\w-]+)/g))
      if (!k.startsWith(id)) bad.push(`${name}: keyframes ${k} is not prefixed with ${id}`);
    for (const [, p] of css.matchAll(/@property\s+(--[\w-]+)/g))
      if (!p.startsWith(`--${id}`)) bad.push(`${name}: @property ${p} is not prefixed with ${id}`);
    css = css
      .replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')
      .replace(/@property[^{]*\{[^{}]*\}/g, '')
      .replace(/@(media|supports|container)[^{]*\{/g, '');
    for (const [, sel] of css.matchAll(/([^{}]+)\{[^{}]*\}/g))
      for (const s of splitList(sel)
        .map((x) => x.trim())
        .filter(Boolean))
        if (!own.test(s)) bad.push(`${name}: selector "${s}" does not include .${id}`);
  }
  assert.deepEqual(bad, []);
});

test('every animation a component uses is defined in that component or in core.css', () => {
  const bad = [];
  for (const { cat, name } of all) {
    const css = read('components', cat.dir, name, 'style.css');
    const mine = new Set([...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]));
    for (const [, v] of css.matchAll(/animation(?:-name)?\s*:\s*([^;}]+)/g))
      for (const part of v.split(','))
        for (const word of part.trim().split(/\s+/))
          if (
            /^[a-z][\w-]*-[\w-]+$|^spin$/.test(word) &&
            !/^(ease|cubic|steps|linear|infinite|alternate|forwards|backwards|both|none|paused|running|normal|reverse)/.test(
              word,
            ) &&
            !word.startsWith('var(') &&
            !mine.has(word) &&
            !coreKeyframes.has(word)
          )
            bad.push(`${name}: animation ${word} is not defined`);
  }
  assert.deepEqual(bad, []);
});

test('titles are unique across the whole collection', () => {
  const seen = new Map(),
    dup = [];
  for (const { cat, name } of all) {
    const t = read('components', cat.dir, name, 'script.js')
      .match(/\btitle:\s*'((?:[^'\\]|\\.)*)'/)?.[1]
      ?.toLowerCase();
    if (seen.has(t)) dup.push(`${t}: ${seen.get(t)} and ${name}`);
    seen.set(t, name);
  }
  assert.deepEqual(dup, []);
});
