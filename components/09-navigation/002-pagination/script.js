UI.push({
  id: 'pagination',
  frame: 'tall',
  title: 'Pagination',
  desc: 'Page numbers under a list through their whole life: hover, focus, press, moving to a new page, the page loading, its results arriving, and pushing past the first or last page. Click a number, an arrow or the dots, or Tab to them; then pick a state above to try each look.',
  states: ['hover', 'focus', 'press', 'change', 'loading', 'results', 'edge'],
  looks: {
    hover: ['tint', 'lift', 'underline'],
    focus: ['ring', 'glow', 'fill'],
    press: ['squish', 'sink', 'dim'],
    change: ['slide', 'fade', 'pop', 'grow'],
    loading: ['dots', 'shimmer', 'spin'],
    results: ['rise', 'fade', 'cascade', 'slide'],
    edge: ['shake', 'dim', 'note', 'bounce'],
  },
  html: `<div class="pagination"><div class="ls"><ul class="rs"></ul><span class="ld" aria-hidden="true"><i></i><i></i><i></i></span><span class="sp" aria-hidden="true">${ic('refresh', 22, 2)}</span></div><p class="ct" aria-live="polite"></p><nav class="k" aria-label="Pages"><button class="pv" type="button" aria-label="Previous page">${ic('chL', 18, 2.2)}</button><div class="pg"><i class="ix" aria-hidden="true"></i></div><button class="nx" type="button" aria-label="Next page">${ic('chR', 18, 2.2)}</button></nav><p class="nt" aria-live="polite"></p></div>`,
  init(r) {
    const k = q(r, '.k'),
      pg = q(r, '.pg'),
      rs = q(r, '.rs'),
      ls = q(r, '.ls'),
      ct = q(r, '.ct'),
      nt = q(r, '.nt'),
      pv = q(r, '.pv'),
      nx = q(r, '.nx'),
      PAGES = 10,
      PER = 4,
      JUMP = 3,
      SLOTS = 7,
      CHANGE = 240,
      LOAD = 520,
      SHOW = 460,
      EDGE = 900,
      ITEMS = [
        'Linen shirt',
        'Canvas tote',
        'Wool socks',
        'Rain jacket',
        'Leather belt',
        'Field cap',
        'Cotton tee',
        'Desk lamp',
        'Trail shoes',
        'Sun hat',
      ],
      COLORS = ['Sand', 'Navy', 'Olive', 'Rust'];
    lookDefaults(k, this.looks);
    pg.insertAdjacentHTML('beforeend', '<button type="button" class="s"></button>'.repeat(SLOTS));
    const slots = qa(pg, '.s');
    let real = 0,
      demo = 0,
      cur = 1,
      tm;
    // Which page or gap each slot shows, with the current page always in view
    const plan = (c) =>
      c <= 4
        ? [1, 2, 3, 4, 5, 'gap+', PAGES]
        : c >= PAGES - 3
          ? [1, 'gap-', ...Array.from({ length: 5 }, (_, i) => PAGES - 4 + i)]
          : [1, 'gap-', c - 1, c, c + 1, 'gap+', PAGES];
    const rows = (c) =>
      Array.from({ length: PER }, (_, i) => {
        const n = (c - 1) * PER + i;
        return `<li style="--n:${i}"><b>${ITEMS[n % ITEMS.length]}</b><span>${COLORS[(n + c) % COLORS.length]}, item ${n + 1}</span></li>`;
      }).join('');
    // Draw the numbers for page c, and the list too unless it is still loading
    const draw = (c, list = true) => {
      const P = plan(c),
        nums = P.filter((p) => typeof p == 'number'),
        // A gap jumps a few pages, always to one it hides
        back = Math.max(2, Math.min(c - JUMP, nums[1] - 1)),
        fwd = Math.min(PAGES - 1, Math.max(c + JUMP, nums.at(-2) + 1));
      P.forEach((p, i) => {
        const b = slots[i],
          gap = typeof p == 'string';
        b.dataset.p = gap ? (p == 'gap-' ? back : fwd) : p;
        b.textContent = gap ? '…' : p;
        b.classList.toggle('gp', gap);
        b.setAttribute('aria-label', gap ? `Jump to page ${b.dataset.p}` : `Page ${p}`);
        if (p === c) (b.setAttribute('aria-current', 'page'), k.style.setProperty('--i', i));
        else b.removeAttribute('aria-current');
      });
      pv.setAttribute('aria-disabled', c == 1);
      nx.setAttribute('aria-disabled', c == PAGES);
      if (list) rs.innerHTML = rows(c);
      ct.textContent = `Showing ${(c - 1) * PER + 1} to ${c * PER} of ${PAGES * PER}`;
    };
    const fx = (el) => (
      qa(r, '.fx-on').forEach((x) => x.classList.remove('fx-on')),
      el && el.classList.add('fx-on')
    );
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        fx(null);
        ls.removeAttribute('data-wait');
        // Back to live: the real page
        if (!k.__life.forced) {
          if (demo) ((demo = 0), (nt.textContent = ''), draw(cur));
          return;
        }
        demo = 1;
        nt.textContent = '';
        const near = cur < PAGES ? cur + 1 : cur - 1,
          c = s == 'edge' ? 1 : s == 'change' || s == 'results' ? near : cur;
        draw(c, s != 'loading');
        if (s == 'hover' || s == 'press')
          fx(slots.find((b) => +b.dataset.p == near && !b.classList.contains('gp')) || nx);
        if (s == 'focus') fx(nx);
        if (s == 'change' || s == 'results')
          (k.style.setProperty('--dir', 1), replay(k, 'go'), replay(ls, 'go'));
        if (s == 'loading') ls.setAttribute('data-wait', '');
        if (s == 'edge')
          (fx(pv), k.style.setProperty('--dir', -1), (nt.textContent = 'You’re on the first page'));
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms, then) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(ms, () => {
        if (k.dataset.state == s) L.set(null);
        then && then();
      });
    };
    const go = (to, from) => {
      if (to < 1 || to > PAGES) {
        nt.textContent = to < 1 ? 'You’re on the first page' : 'You’re on the last page';
        fx(to < 1 ? pv : nx);
        k.style.setProperty('--dir', to < 1 ? -1 : 1);
        return moment('edge', EDGE, () => (fx(null), (nt.textContent = '')));
      }
      if (to == cur) return;
      const dir = to > cur ? 1 : -1;
      cur = to;
      nt.textContent = '';
      k.style.setProperty('--dir', dir);
      ls.style.setProperty('--dir', dir);
      draw(cur, false);
      replay(k, 'go');
      // Keep focus on the button that now holds this page, or on the arrow pressed
      if (from && from.classList.contains('s') && document.activeElement == from) {
        const same = slots.find((b) => +b.dataset.p == cur && !b.classList.contains('gp'));
        same && same.focus();
      }
      moment('change', CHANGE, () => {
        ls.setAttribute('data-wait', '');
        rs.setAttribute('aria-busy', 'true');
        L.set('loading');
        tm = later(LOAD, () => {
          ls.removeAttribute('data-wait');
          rs.removeAttribute('aria-busy');
          rs.innerHTML = rows(cur);
          replay(ls, 'go');
          moment('results', SHOW);
        });
      });
    };
    pg.addEventListener('click', (e) => {
      const b = e.target.closest('.s');
      if (b) go(+b.dataset.p, b);
    });
    pv.addEventListener('click', () => go(cur - 1, pv));
    nx.addEventListener('click', () => go(cur + 1, nx));
    draw(cur);
  },
});
