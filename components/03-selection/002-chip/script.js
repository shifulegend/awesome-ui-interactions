UI.push({
  id: 'chip',
  title: 'Filter chip',
  desc: 'Filter chips through their whole life: hover, focus, press, turning on, turning off, hitting the limit of three and one that is unavailable. The count of places updates as you pick. Then pick a state above to try each look.',
  states: ['hover', 'focus', 'press', 'on', 'off', 'limit', 'disabled'],
  looks: {
    hover: ['tint', 'lift', 'border'],
    focus: ['ring', 'glow', 'inset'],
    press: ['squish', 'sink', 'dim'],
    on: ['tick', 'fill', 'pop', 'outline'],
    off: ['fade', 'untick', 'quick'],
    limit: ['shake', 'flash', 'note'],
    disabled: ['dim', 'strike', 'lock'],
  },
  html: `<div class="chip"><div class="k" role="group" aria-label="Filters for places to eat"></div><p class="ft"><span class="ct" aria-live="polite"></span><button class="ca" type="button">Clear all</button></p><p class="lm" role="alert"></p></div>`,
  init(r) {
    const k = q(r, '.k'),
      ct = q(r, '.ct'),
      lm = q(r, '.lm'),
      looks = this.looks,
      CHIPS = [
        ['Open now', 0.6],
        ['Under 30 euros', 0.55],
        ['Vegan', 0.3],
        ['Rated 4+', 0.5],
        ['Outdoor seating', 0.4],
        ['Delivery', 0, 'off'],
      ],
      ALL = 48,
      MAX = 3,
      MOMENT = 520,
      LIMIT = 1100;
    const chips = [];
    const picked = () => chips.filter((c) => c.getAttribute('aria-pressed') == 'true');
    const count = () => {
      const n = picked().reduce((a, c) => a * c.__share, ALL);
      const p = Math.max(1, Math.round(n));
      ct.textContent = picked().length ? `${p} place${p == 1 ? '' : 's'} match` : `${ALL} places`;
      k.toggleAttribute('data-full', picked().length >= MAX);
    };
    CHIPS.forEach(([t, share, kind]) => {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'c';
      c.__share = share;
      c.setAttribute('aria-pressed', 'false');
      c.innerHTML = `<span class="ti" aria-hidden="true">${ic(kind ? 'lock' : 'check', 14)}</span><span class="tx"></span>`;
      q(c, '.tx').textContent = t;
      Object.entries(looks).forEach(([s, L]) => c.setAttribute('data-' + s, L[0]));
      k.append(c);
      const set = life(c, { settle: { on: MOMENT, off: MOMENT, limit: LIMIT } }).set;
      c.__set = set;
      c.addEventListener('click', () => {
        if (kind) return;
        const on = c.getAttribute('aria-pressed') != 'true';
        if (on && picked().length >= MAX) {
          set('limit');
          lm.textContent = `Three filters at most. Turn one off to add ${t}.`;
          return;
        }
        lm.textContent = '';
        c.setAttribute('aria-pressed', on);
        set(on ? 'on' : 'off');
        count();
      });
      if (kind) {
        // life() marks it aria-disabled; it stays in the tab order so its reason can be read
        set('disabled');
        c.title = 'Not offered near you yet';
        c.setAttribute('aria-label', t + ', not offered near you yet');
      }
      chips.push(c);
    });
    q(r, '.ca').addEventListener('click', () => {
      picked().forEach((c) => (c.setAttribute('aria-pressed', 'false'), c.__set('off')));
      lm.textContent = '';
      count();
    });
    k.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key],
        i = chips.indexOf(document.activeElement);
      if (!d || i < 0) return;
      e.preventDefault();
      chips[(i + d + chips.length) % chips.length].focus();
    });
    count();
  },
});
