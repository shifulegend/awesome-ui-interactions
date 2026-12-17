UI.push({
  id: 'menu',
  title: 'Dropdown menu',
  desc: 'One dropdown through its whole life: the button, opening, moving through items, choosing and closing. Pick a state above it, then try each look.',
  states: ['hover', 'focus', 'press', 'open', 'item', 'select', 'close', 'disabled'],
  looks: {
    hover: ['tint', 'lift', 'ring'],
    focus: ['ring', 'halo'],
    press: ['sink', 'squash'],
    open: ['origin', 'drop', 'scale', 'unfold', 'stagger', 'blind', 'spring', 'blur', 'slide'],
    item: ['glide', 'tint', 'bar', 'indent', 'icon', 'underline', 'invert', 'dock'],
    select: ['check', 'flash', 'collapse', 'ripple', 'label'],
    close: ['fade', 'shrink', 'lift', 'blind'],
  },
  html: (() => {
    const O = [
      ['clock', 'Newest'],
      ['undo', 'Oldest'],
      ['heart', 'Most liked'],
      ['sort', 'Name A to Z'],
    ];
    return `<div class="menu"><div class="m"><button class="t" type="button" aria-haspopup="menu" aria-expanded="false">${ic('sort', 16)}<span class="tl"><span class="v0">Newest</span><span class="v1">Newest</span></span>${ic('chD', 16, 2)}</button><div class="ls" role="menu"><span class="hl" aria-hidden="true"></span><span class="ck" aria-hidden="true">${ic('check', 16, 2.25)}</span>${O.map(
      ([k, t], i) =>
        `<button class="o" type="button" role="menuitemradio" aria-checked="${!i}" tabindex="-1" style="--n:${i}">${ic(k, 16)}<span>${t}</span><i class="rp"></i></button>`,
    ).join('')}</div></div></div>`;
  })(),
  // opts.items: the four options' words (a page re-wording the piece)
  init(r, opts = {}) {
    if (opts.items) {
      qa(r, '.o span').forEach((s, i) => (s.textContent = opts.items[i]));
      qa(r, '.tl span').forEach((s) => (s.textContent = opts.items[0]));
    }
    const m = q(r, '.m'),
      t = q(r, '.t'),
      O = qa(r, '.o'),
      v0 = q(r, '.v0'),
      v1 = q(r, '.v1');
    lookDefaults(m, this.looks);
    let cur = 0;
    const hi = (i) => {
      m.style.setProperty('--h', i);
      O.forEach((o, k) => o.classList.toggle('hv', k == i));
    };
    const choose = (i) => {
      v0.textContent = v1.textContent;
      v1.textContent = O[i].textContent;
      cur = i;
      m.style.setProperty('--i', i);
      O.forEach((o, k) => o.setAttribute('aria-checked', k == i));
      replay(q(m, '.tl'), 'go');
    };
    m.style.setProperty('--i', 0);
    const L = life(m, {
      settle: { select: 600, close: 420 },
      onState: (s, from, demo) => {
        t.setAttribute('aria-expanded', ['open', 'item', 'select'].includes(s));
        if (s == 'open' || s == 'item') hi(s == 'item' ? (cur + 1) % 4 : -1);
        // Picking the next option is the chip tour's way of showing 'select'; a real click has
        // already chosen the option that was clicked
        if (s == 'select' && demo) choose((cur + 1) % 4);
        if (from == 'select' && s != 'close' && L) L.set('close');
      },
    });
    const open = () => ['open', 'item', 'select'].includes(m.dataset.state);
    t.addEventListener('click', () => {
      if (m.dataset.state == 'disabled') return;
      if (open()) L.set('close');
      else {
        L.set('open');
        hi(-1);
      }
    });
    O.forEach((o, i) => {
      o.addEventListener('pointerenter', () => hi(i));
      o.addEventListener('click', (e) => {
        const b = o.getBoundingClientRect();
        o.style.setProperty('--x', e.clientX - b.left + 'px');
        choose(i);
        L.set('select');
      });
    });
    m.addEventListener('keydown', (e) => {
      if (!open()) return;
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      const h = +getComputedStyle(m).getPropertyValue('--h') || 0;
      if (d) {
        e.preventDefault();
        hi((h + d + 4) % 4);
        O[(h + d + 4) % 4].focus();
      }
      if (e.key == 'Escape') (L.set('close'), t.focus());
    });
    outside(m, () => open() && L.set('close'));
  },
});
