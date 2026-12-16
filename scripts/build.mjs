// Builds the site from src/ and components/:
//   index.html               home page with search across every component
//   categories/<name>.html   one gallery page per category
//   components/.../demo.html one standalone page per component
// Usage: node scripts/build.mjs   (no dependencies)
// Set NO_DEMO_LINKS=1 to build pages whose titles don't link to the demo pages.
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
  unlinkSync,
} from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const fill = (tpl, vars) =>
  tpl.replace(/\/\*\{\{(\w+)\}\}\*\/|\{\{(\w+)\}\}/g, (_, a, b) => String(vars[a ?? b] ?? ''));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

let cats = JSON.parse(read('src', 'categories.json')).map((c) => ({
  ...c,
  key: c.dir.replace(/^\d+-/, ''),
}));
// tokens.css (the design system) comes first so core and every component can use it
const coreCss = [read('src', 'tokens.css'), read('src', 'core.css')].join('\n');
const coreJs = [read('src', 'icons.js'), read('src', 'core.js')].join('\n');
const galleryCss = read('src', 'gallery', 'gallery.css');

// Collect components in order and number them 1, 2, 3 ...
const all = [];
for (const cat of cats) {
  const dir = join(root, 'components', cat.dir);
  cat.items = [];
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).sort()) {
    const css = read('components', cat.dir, name, 'style.css');
    const js = read('components', cat.dir, name, 'script.js');
    if ((js.match(/\bUI\.push\(/g) || []).length !== 1)
      throw new Error(`components/${cat.dir}/${name}/script.js must call UI.push once`);
    const meta = (k) =>
      (js.match(new RegExp(`\\b${k}:\\s*'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1]?.replace(/\\'/g, "'");
    const c = { cat, name, css, js, title: meta('title'), desc: meta('desc'), n: all.length + 1 };
    if (!c.title || !c.desc)
      throw new Error(`components/${cat.dir}/${name}: missing title or desc`);
    all.push(c);
    cat.items.push(c);
  }
}
const total = all.length;
cats = cats.filter((c) => c.items.length); // a category with nothing in it yet gets no page
const titles = new Set();
for (const c of all) {
  if (titles.has(c.title.toLowerCase())) throw new Error(`Duplicate title: ${c.title}`);
  titles.add(c.title.toLowerCase());
}

// Category pages
mkdirSync(join(root, 'categories'), { recursive: true });
// Start clean so a category that was emptied or renamed leaves no page behind
for (const f of readdirSync(join(root, 'categories')))
  if (f.endsWith('.html')) unlinkSync(join(root, 'categories', f));
const catTpl = read('src', 'pages', 'category.html');
const galleryJs = read('src', 'gallery', 'gallery.js');
cats.forEach((cat, ci) => {
  const chips = cats
    .map(
      (k) =>
        `<a href="${k.key}.html" style="--k:${k.color}"${k == cat ? ' aria-current="page"' : ''}><i></i>${esc(k.name)}</a>`,
    )
    .join('');
  const prev = cats[ci - 1],
    next = cats[ci + 1];
  const pager =
    (prev ? `<a href="${prev.key}.html">← ${esc(prev.name)}</a>` : '<span></span>') +
    (next
      ? `<a href="${next.key}.html">${esc(next.name)} →</a>`
      : '<a href="../index.html">All categories →</a>');
  const js = [
    coreJs,
    ...cat.items.map(
      (c) =>
        `/* ${c.n}. ${c.title} */\n{\n${c.js}\n}\nUI.at(-1).n = ${c.n};` +
        (process.env.NO_DEMO_LINKS
          ? ''
          : `\nUI.at(-1).path = '../components/${cat.dir}/${c.name}/demo.html';`),
    ),
    galleryJs,
  ].join('\n');
  const css = [
    coreCss,
    galleryCss,
    ...cat.items.map((c) => `/* ${c.n}. ${c.title} */\n${c.css}`),
  ].join('\n');
  writeFileSync(
    join(root, 'categories', `${cat.key}.html`),
    fill(catTpl, {
      name: esc(cat.name),
      lname: esc(cat.name.toLowerCase()),
      color: cat.color,
      count: cat.items.length,
      first: cat.items[0].n,
      last: cat.items.at(-1).n,
      chips,
      pager,
      css,
      js,
    }),
  );
});

// Home page
const tiles = cats
  .map(
    (k) =>
      `<a class="tile" href="categories/${k.key}.html" style="--c:${k.color}"><b>${esc(k.name)}</b><small>${k.items.length} interactions, numbers ${k.items[0].n} to ${k.items.at(-1).n}</small><span class="ex">${k.items
        .slice(0, 4)
        .map((c) => esc(c.title))
        .join(', ')} and more</span></a>`,
  )
  .join('');
const homeJs = [
  `const CATS = ${JSON.stringify(cats.map((k) => ({ key: k.key, name: k.name, color: k.color })))};`,
  `const SEARCH = ${JSON.stringify(all.map((c) => [c.n, c.title, c.desc, cats.indexOf(c.cat)]))};`,
  read('src', 'pages', 'home.js'),
].join('\n');
writeFileSync(
  join(root, 'index.html'),
  fill(read('src', 'pages', 'home.html'), {
    total,
    tiles,
    css: [coreCss, galleryCss].join('\n'),
    js: homeJs,
  }),
);

// Standalone demo pages
const demoTpl = read('src', 'demo.html');
const demoCss = read('src', 'demo.css');
for (const c of all) {
  writeFileSync(
    join(root, 'components', c.cat.dir, c.name, 'demo.html'),
    fill(demoTpl, {
      title: esc(c.title),
      desc: esc(c.desc),
      total,
      back: `../../../categories/${c.cat.key}.html#i${c.n}`,
      core_css: coreCss,
      demo_css: demoCss,
      core_js: coreJs,
      css: c.css,
      js: c.js,
    }),
  );
}
const site = JSON.parse(read('package.json')).homepage;
// Keep the README's counts and category table in step with the components
const readme = read('README.md')
  .replace(
    /<!-- count -->[\s\S]*?<!-- \/count -->/,
    `<!-- count -->${total} interactions in ${cats.length} categories so far.<!-- /count -->`,
  )
  .replace(
    /<!-- categories -->[\s\S]*?<!-- \/categories -->/,
    `<!-- categories -->\n| # | Category | Interactions | Numbers |\n|---|---|---|---|\n${cats
      .map(
        (k, i) =>
          `| ${i + 1} | [${k.name}](${site}categories/${k.key}.html) | ${k.items.length} | ${k.items[0].n} to ${k.items.at(-1).n} |`,
      )
      .join('\n')}\n<!-- /categories -->`,
  );
writeFileSync(join(root, 'README.md'), readme);
console.log(`Built index.html, ${cats.length} category pages and ${total} demo pages.`);

// A plain list of every interaction, for people and coding agents to scan
const catalog = [
  '# Catalogue',
  '',
  `All ${total} interactions, grouped by category. Each folder holds a \`style.css\` and a \`script.js\`; the live demos are at ${site}.`,
  '',
  ...cats.flatMap((cat) => [
    `## ${cat.name}`,
    '',
    ...cat.items.map(
      (c) => `- **${c.n}. ${c.title}**: ${c.desc} \`components/${cat.dir}/${c.name}/\``,
    ),
    '',
  ]),
].join('\n');
writeFileSync(join(root, 'CATALOG.md'), catalog);
