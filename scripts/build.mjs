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

// How many interactions a component holds: an element with a lifecycle counts one per look of
// each declared state (a state with no list of looks counts once); a plain design counts one.
const literal = (js, key, open, close) => {
  const i = js.search(new RegExp(`\\b${key}:\\s*\\${open}`));
  if (i < 0) return null;
  let d = 0;
  for (let j = js.indexOf(open, i); j < js.length; j++) {
    if (js[j] == open) d++;
    else if (js[j] == close && !--d)
      return Function(`return ${js.slice(js.indexOf(open, i), j + 1)}`)();
  }
  return null;
};
const interactions = (js) => {
  const states = literal(js, 'states', '[', ']');
  if (!states) return 1;
  const looks = literal(js, 'looks', '{', '}') || {};
  return states.reduce((n, s) => n + (looks[s]?.length || 1), 0);
};
const plural = (n, w) => `${n} ${w}${n == 1 ? '' : 's'}`;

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
    const c = {
      cat,
      name,
      css,
      js,
      title: meta('title'),
      desc: meta('desc'),
      frame: meta('frame'),
      n: all.length + 1,
    };
    c.k = interactions(js);
    if (!c.title || !c.desc)
      throw new Error(`components/${cat.dir}/${name}: missing title or desc`);
    all.push(c);
    cat.items.push(c);
  }
}
const total = all.reduce((n, c) => n + c.k, 0);
const sum = (items) => items.reduce((n, c) => n + c.k, 0);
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
      count: sum(cat.items),
      first: cat.items[0].n,
      last: cat.items.at(-1).n,
      chips,
      pager,
      css,
      js,
    }),
  );
});

// Home page: a checkout made of the pieces its template names with data-part, a search across
// everything, and a tile per category that plays the category's first piece.
const homeTpl = read('src', 'pages', 'home.html');
const byKey = new Map(all.map((c) => [`${c.cat.dir}/${c.name}`, c]));
const part = (k) => {
  const c = byKey.get(k);
  if (!c) throw new Error(`src/pages/home.html names a piece that does not exist: ${k}`);
  return c;
};
const href = (c) => `categories/${c.cat.key}.html#i${c.n}`;
const heroParts = [...new Set([...homeTpl.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]))].map(
  part,
);
// A home tile has a short frame, so it shows the first design that fits one.
const tileOf = (k) => k.items.find((c) => c.frame !== 'tall') || k.items[0];
const tileParts = cats.map(tileOf);
const homeParts = [...new Set([...heroParts, ...tileParts])];
const tiles = cats
  .map((k) => {
    const c = tileOf(k);
    return `<article class="tile" data-tile="${c.cat.dir}/${c.name}"><div class="stage" inert aria-hidden="true"><div class="fr"></div></div><a class="go" href="categories/${k.key}.html"><b>${esc(k.name)}</b><span>${sum(k.items)} to try</span></a></article>`;
  })
  .join('');
const homeJs = [
  `const CATS = ${JSON.stringify(cats.map((k) => ({ key: k.key, name: k.name })))};`,
  `const SEARCH = ${JSON.stringify(all.map((c) => [c.n, c.title, c.desc, cats.indexOf(c.cat)]))};`,
  coreJs,
  ...homeParts.map(
    (c) =>
      `/* ${c.n}. ${c.title} */\n{\n${c.js}\n}\nUI.at(-1).n = ${c.n};\nUI.at(-1).key = '${c.cat.dir}/${c.name}';`,
  ),
  read('src', 'pages', 'home.js'),
].join('\n');
// AutoAnimate ships as an ES module. A page opened from disk (file://) cannot import() one, so
// the build inlines it: the vendored file stays unchanged, only its final export is swapped
// for a value.
const autoAnimateInline = (() => {
  const src = read('vendor', 'auto-animate', 'index.mjs');
  const m = src.match(/export\{([^}]*)\};?\s*$/);
  if (!m) throw new Error('vendor/auto-animate/index.mjs: its export line has changed');
  const name = m[1]
    .split(',')
    .map((x) => x.trim())
    .find((x) => /\bas default$/.test(x))
    .split(' ')[0];
  return `const autoAnimate = (() => {\n${src.slice(0, m.index)}\nreturn ${name};\n})();`;
})();
const repo = JSON.parse(read('package.json')).repository.url;
writeFileSync(
  join(root, 'index.html'),
  fill(
    homeTpl
      .replace(/href="#part:([^"]+)"/g, (_, k) => `href="${href(part(k))}"`)
      .replace(/\{\{title:([^}]+)\}\}/g, (_, k) => esc(part(k).title)),
    {
      total,
      cards: all.length,
      ncats: cats.length,
      repo,
      tiles,
      css: [
        coreCss,
        galleryCss,
        read('src', 'pages', 'home.css'),
        ...homeParts.map((c) => `/* ${c.n}. ${c.title} */\n${c.css}`),
      ].join('\n'),
      js: homeJs,
      module: autoAnimateInline + '\n' + read('src', 'pages', 'home.mjs'),
    },
  ),
);

// The working demo screen: a trip workspace built from gallery pieces (src/pages/app.*)
const appTpl = read('src', 'pages', 'app.html');
const appParts = [...new Set([...appTpl.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]))].map(
  part,
);
writeFileSync(
  join(root, 'app.html'),
  fill(
    appTpl
      .replace(/href="#part:([^"]+)"/g, (_, k) => `href="${href(part(k))}"`)
      .replace(/\{\{title:([^}]+)\}\}/g, (_, k) => esc(part(k).title)),
    {
      total: total.toLocaleString('en'),
      css: [
        coreCss,
        read('src', 'pages', 'app.css'),
        ...appParts.map((c) => `/* ${c.n}. ${c.title} */\n${c.css}`),
      ].join('\n'),
      js: [
        coreJs,
        ...appParts.map(
          (c) =>
            `/* ${c.n}. ${c.title} */\n{\n${c.js}\n}\nUI.at(-1).n = ${c.n};\nUI.at(-1).key = '${c.cat.dir}/${c.name}';`,
        ),
        read('src', 'pages', 'app.js'),
      ].join('\n'),
    },
  ),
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
    `<!-- count -->${total.toLocaleString('en')} interactions in ${cats.length} categories.<!-- /count -->`,
  )
  .replace(
    /<!-- categories -->[\s\S]*?<!-- \/categories -->/,
    `<!-- categories -->\n| # | Category | Interactions | Numbers |\n|---|---|---|---|\n${cats
      .map(
        (k, i) =>
          `| ${i + 1} | [${k.name}](${site}categories/${k.key}.html) | ${sum(k.items)} | ${k.items[0].n} to ${k.items.at(-1).n} |`,
      )
      .join('\n')}\n<!-- /categories -->`,
  );
writeFileSync(join(root, 'README.md'), readme);
console.log(
  `Built index.html, ${cats.length} category pages and ${all.length} demo pages: ${total} interactions.`,
);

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
