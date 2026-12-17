/* Renders one category page. Each component has already pushed itself onto UI
   and been given its number by the build script. Components start the first
   time their card scrolls near the screen, so a long page stays quick. */
const grid = document.getElementById('grid'),
  qi = document.getElementById('q'),
  cnt = document.getElementById('count'),
  empty = document.getElementById('empty');

grid.innerHTML = UI.map(
  (x) =>
    `<article class="card" id="i${x.n}" data-k="${escH([x.n, x.title, x.desc].join(' ').toLowerCase())}"><div class="stage${x.frame === 'tall' ? ' tall' : ''}"></div>${x.states ? '<div class="states" role="group" aria-label="Show a state"></div>' : ''}<div class="meta"><span class="num">${x.n}</span><div><h3>${x.path ? `<a href="${x.path}">${x.title}</a>` : x.title}</h3><p>${x.desc}</p></div></div></article>`,
).join('');
// Fill every state bar now, before its card starts, so a card never grows when it starts
// and pushes the cards below it down the page.
UI.forEach(
  (x) =>
    x.states &&
    lifeBar(
      document.querySelector(`#i${x.n} .states`),
      document.querySelector(`#i${x.n} .stage`),
      x.states,
      x.looks,
    ),
);

const start = (card) => {
  const x = UI.find((u) => 'i' + u.n == card.id),
    st = card.querySelector('.stage');
  st.innerHTML = x.html;
  try {
    x.init && x.init(st);
  } catch (e) {
    console.error(`${x.title} failed to start`, e);
  }
  anchor(st);
  st.dispatchEvent(new Event('seen'));
};

// Start cards as they come near the screen, and pause animations in cards that leave it.
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      const c = e.target;
      c.classList.toggle('on', e.isIntersecting);
      if (e.isIntersecting && !c.started) {
        c.started = 1;
        start(c);
      }
    }),
  { rootMargin: '200px' },
);
document.querySelectorAll('.card').forEach((c) => io.observe(c));

const apply = () => {
  const ws = qi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let n = 0;
  grid.querySelectorAll('.card').forEach((c) => {
    const ok = ws.every((w) => (/^\d+$/.test(w) ? c.id == 'i' + w : c.dataset.k.includes(w)));
    c.hidden = !ok;
    if (ok) n++;
  });
  cnt.textContent = n == UI.length ? `${UI.length} on this page` : `Showing ${n} of ${UI.length}`;
  empty.hidden = n > 0;
};
qi.addEventListener('input', apply);
apply();
