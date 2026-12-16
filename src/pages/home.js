/* Home page search. SEARCH holds [number, title, description, category index]
   for every component and CATS the category names and file names; both are
   written in by the build script. */
const qi = document.getElementById('q'),
  res = document.getElementById('results'),
  hits = document.getElementById('hits'),
  cnt = document.getElementById('count'),
  cats = document.getElementById('cats');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const KEYS = SEARCH.map(([n, t, d, c]) => [n, t, d, CATS[c].name].join(' ').toLowerCase());
const MAX = 60;

const run = () => {
  const ws = qi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  res.hidden = !ws.length;
  cats.hidden = !!ws.length;
  if (!ws.length) return;
  const found = SEARCH.filter((x, i) =>
    ws.every((w) => (/^\d+$/.test(w) ? String(x[0]) == w : KEYS[i].includes(w))),
  );
  cnt.textContent = found.length
    ? `${found.length} match${found.length == 1 ? '' : 'es'}${found.length > MAX ? `, showing the first ${MAX}` : ''}`
    : 'Nothing matches. Try a shorter word, like “menu” or “drag”.';
  hits.innerHTML = found
    .slice(0, MAX)
    .map(([n, t, d, c]) => {
      const k = CATS[c];
      return `<li style="--c:${k.color}"><a href="categories/${k.key}.html#i${n}"><span class="num">${n}</span><span><b>${esc(t)}</b><small>${esc(k.name)}. ${esc(d)}</small></span></a></li>`;
    })
    .join('');
};
qi.addEventListener('input', run);
run();
