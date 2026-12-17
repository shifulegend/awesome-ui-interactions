UI.push({
  id: 'search',
  title: 'Search field',
  desc: 'One search field through its whole life: hover, focus, waiting for you to stop typing, results arriving, moving through them, matches marked, clearing and no results. Pick a state above it, then try each look.',
  states: ['hover', 'focus', 'loading', 'results', 'item', 'match', 'clear', 'empty', 'disabled'],
  looks: {
    hover: ['tint', 'lift', 'ring'],
    focus: ['ring', 'glow', 'widen', 'lift'],
    loading: ['spinner', 'bar', 'dots'],
    results: ['drop', 'fade', 'stagger', 'slide', 'grow'],
    item: ['tint', 'bar', 'glide'],
    match: ['bold', 'mark', 'underline'],
    clear: ['spin', 'fade', 'sweep'],
    empty: ['note', 'tilt', 'nudge'],
  },
  html: `<div class="search"><div class="k"><div class="f">${ic('search', 18)}<span class="sp" aria-hidden="true"></span><span class="dt" aria-hidden="true"><i></i><i></i><i></i></span><input class="in" type="search" placeholder="Search the shop" aria-label="Search the shop" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="search-ls" aria-autocomplete="list" /><button class="cl" type="button" aria-label="Clear search">${ic('x', 14, 2.25)}</button><i class="br" aria-hidden="true"></i></div><div class="ls" id="search-ls" role="listbox" aria-label="Results"><span class="hl" aria-hidden="true"></span><div class="rs"></div><p class="no">Nothing matches <b></b>. Try a shorter word.</p></div></div></div>`,
  // opts.placeholder: the field's prompt and name (a page re-wording the piece)
  init(r, opts = {}) {
    const k = q(r, '.k'),
      i = q(r, '.in'),
      rs = q(r, '.rs'),
      no = q(r, '.no b');
    if (opts.placeholder) {
      i.placeholder = opts.placeholder;
      i.setAttribute('aria-label', opts.placeholder);
    }
    const ALL = [
      'Linen overshirt',
      'Linen trousers',
      'Linen shorts',
      'Cotton tee',
      'Wool sweater',
      'Denim jacket',
      'Canvas tote',
      'Leather belt',
    ];
    lookDefaults(k, this.looks);
    let hits = [],
      h = -1,
      real = 0,
      t;
    const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    const hi = (n) => {
      h = n;
      k.style.setProperty('--h', n);
      qa(rs, '.o').forEach((o, m) => o.classList.toggle('hv', m == n));
      i.setAttribute('aria-activedescendant', n < 0 ? '' : 'search-o' + n);
    };
    const show = () => {
      const v = i.value.trim().toLowerCase();
      hits = v ? ALL.filter((x) => x.toLowerCase().includes(v)).slice(0, 4) : [];
      rs.innerHTML = hits
        .map((x, n) => {
          const a = x.toLowerCase().indexOf(v);
          return `<div class="o" id="search-o${n}" role="option" style="--n:${n}">${esc(x.slice(0, a))}<mark>${esc(x.slice(a, a + v.length))}</mark>${esc(x.slice(a + v.length))}</div>`;
        })
        .join('');
      no.textContent = i.value.trim();
      hi(-1);
      return hits.length ? 'results' : 'empty';
    };
    const sync = () => {
      k.classList.toggle('has', !!i.value);
      i.setAttribute('aria-expanded', ['results', 'item', 'match'].includes(k.dataset.state));
    };
    const L0 = life(k, {
      settle: { clear: 420 },
      onState: (s, from) => {
        i.disabled = s == 'disabled';
        // Fill in example text only when a state is picked above the demo, not while in use
        if (real) return sync();
        if (['loading', 'results', 'item', 'match', 'clear'].includes(s) && !i.value)
          i.value = 'lin';
        if (s == 'empty') i.value = 'velvet';
        if (['results', 'item', 'match', 'empty'].includes(s)) show();
        if (s == 'item') hi(1);
        if (s == 'clear') replay(k, 'wipe');
        if (from == 'clear' && s != 'clear') ((i.value = ''), show());
        sync();
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    i.addEventListener('input', () => {
      clearTimeout(t);
      sync();
      if (!i.value.trim()) return (L.set(null), show(), sync());
      // Wait for a short pause in typing before searching
      L.set('loading');
      t = later(RM ? 0 : 450, () => (L.set(show()), sync()));
    });
    i.addEventListener('keydown', (e) => {
      const st = k.dataset.state;
      if (e.key == 'Escape') {
        if (i.value) (e.preventDefault(), L.set('clear'));
        return;
      }
      if (!['results', 'item', 'match'].includes(st) || !hits.length) return;
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (d) {
        e.preventDefault();
        hi((h + d + hits.length) % hits.length);
        L.set('item');
      }
      if (e.key == 'Enter' && h > -1) {
        i.value = hits[h];
        L.set(null);
        show();
        sync();
      }
    });
    rs.addEventListener('pointermove', (e) => {
      const o = e.target.closest('.o');
      if (o && qa(rs, '.o').indexOf(o) != h) (hi(qa(rs, '.o').indexOf(o)), L.set('item'));
    });
    rs.addEventListener('click', (e) => {
      const o = e.target.closest('.o');
      if (!o) return;
      i.value = o.textContent;
      L.set(null);
      show();
      sync();
      i.focus();
    });
    q(r, '.cl').addEventListener('click', () => (L.set('clear'), i.focus()));
    outside(
      k,
      () =>
        ['results', 'item', 'match', 'empty'].includes(k.dataset.state) && (L.set(null), sync()),
    );
  },
});
