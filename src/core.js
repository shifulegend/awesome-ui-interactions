/* Small helpers shared by every component. UI collects the components in the order they load. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const UI = [];
const q = (r, s) => r.querySelector(s),
  qa = (r, s) => [...r.querySelectorAll(s)];
const later = (ms, f) => setTimeout(f, ms);
const replay = (el, c) => {
  el.classList.remove(c);
  void el.offsetWidth;
  el.classList.add(c);
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Icons come from src/icons.js (the P map). w is the stroke width; 1.75 suits most sizes.
const ic = (k, s = 20, w = 1.75) =>
  `<svg class="ic" data-ic="${k}" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
// Swap an icon for another: the old strokes draw off, the new ones draw on.
const icSwap = (svg, k) => {
  if (!svg || svg.dataset.ic == k) return;
  svg.dataset.ic = k;
  if (RM) return void (svg.innerHTML = P[k]);
  const old = [...svg.children];
  old.forEach((p) => p.setAttribute('pathLength', 1));
  old.forEach((p) =>
    p.animate(
      { strokeDashoffset: [0, 1], opacity: [1, 0] },
      { duration: 140, easing: 'ease-in', fill: 'forwards' },
    ),
  );
  later(130, () => {
    svg.innerHTML = P[k];
    [...svg.children].forEach((p, i) => {
      p.setAttribute('pathLength', 1);
      p.style.strokeDasharray = 1;
      p.animate(
        { strokeDashoffset: [1, 0] },
        { duration: 260, delay: i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
      );
    });
  });
};
const drag = (el, { down, move, up }) => {
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    let o = down && down(e);
    if (o === false) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch (_) {}
    // A drag never selects or drags text, wherever the piece is mounted (the stage's
    // user-select:none covers only pieces inside a stage). Drop what is already selected and
    // refuse new selection and native drags until the pointer is released.
    getSelection()?.removeAllRanges();
    const stop = (ev) => ev.preventDefault();
    document.addEventListener('selectstart', stop);
    document.addEventListener('dragstart', stop);
    el.setAttribute('data-dragging', '');
    const mv = (ev) => move && move(ev),
      u = (ev) => {
        document.removeEventListener('selectstart', stop);
        document.removeEventListener('dragstart', stop);
        el.removeAttribute('data-dragging');
        el.removeEventListener('pointermove', mv);
        el.removeEventListener('pointerup', u);
        el.removeEventListener('pointercancel', u);
        up && up(ev);
      };
    el.addEventListener('pointermove', mv);
    el.addEventListener('pointerup', u);
    el.addEventListener('pointercancel', u);
  });
};
const outside = (root, f) =>
  document.addEventListener('pointerdown', (e) => {
    if (!root.contains(e.target)) f();
  });
const slider = (w, { min = 0, max = 100, val = 50, step = 1, on, kn }) => {
  const k = kn || q(w, '.kn');
  let v = val;
  const o = () => w.getBoundingClientRect();
  const set = (nv, src) => {
    nv = clamp(Math.round(nv / step) * step, min, max);
    const ch = nv != v;
    v = nv;
    on(v, ch, src);
  };
  drag(w, {
    down: (e) => {
      k.classList.add('ac');
      w.classList.add('dr');
      const b = o();
      set(min + ((e.clientX - b.left) / b.width) * (max - min), 'p');
    },
    move: (e) => {
      const b = o();
      set(min + ((e.clientX - b.left) / b.width) * (max - min), 'p');
    },
    up: () => {
      k.classList.remove('ac');
      w.classList.remove('dr');
    },
  });
  k.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) {
      e.preventDefault();
      set(v + d * step, 'k');
    }
    if (e.key == 'Home') {
      e.preventDefault();
      set(min, 'k');
    }
    if (e.key == 'End') {
      e.preventDefault();
      set(max, 'k');
    }
  });
  set(val, 'i');
  return {
    get v() {
      return v;
    },
    set,
  };
};
const escH = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

// Scroll a list so an item is visible, moving only that list (never the stage or the page).
const keepInView = (list, item) => {
  if (!list || !item) return;
  const l = list.getBoundingClientRect(),
    r = item.getBoundingClientRect();
  if (r.top < l.top) list.scrollTop -= l.top - r.top;
  else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom;
};

/* The lifecycle. Every element moves through the same states:
     idle, hover, focus, press              set by real pointer and keyboard use
     loading, success, error, disabled      set by the design with set()
     enter, leave                            played with enter() and leave()
   The current one is written to data-state, so CSS styles each state once.
   Held states (loading, success, error, disabled) outrank the passing ones.
   force() lets the gallery's state chips show any state on demand. */
const STATES = [
  'idle',
  'hover',
  'focus',
  'press',
  'loading',
  'success',
  'error',
  'disabled',
  'enter',
  'leave',
];
const life = (el, { onState, settle = { success: 1400, error: 1400 } } = {}) => {
  let held = null,
    passing = 'idle',
    forced = null,
    t;
  const write = () => {
    const s = forced || held || passing;
    if (el.dataset.state == s) return;
    const from = el.dataset.state || 'idle';
    el.dataset.state = s;
    el.toggleAttribute('aria-busy', s == 'loading');
    if (el.matches('button, input, select, textarea')) el.disabled = s == 'disabled';
    else el.toggleAttribute('aria-disabled', s == 'disabled');
    // demo is true only while a state chip or the home tour holds the state (force), so a piece
    // can run tour-only behaviour without a flag of its own and never run it for real use
    onState && onState(s, from, !!forced);
  };
  const pass = (s) => ((passing = s), write());
  el.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && pass('hover'));
  el.addEventListener('pointerleave', () =>
    pass(el.matches(':focus-visible, :has(:focus-visible)') ? 'focus' : 'idle'),
  );
  el.addEventListener('pointerdown', (e) => e.button < 1 && pass('press'));
  el.addEventListener('pointerup', (e) => pass(e.pointerType == 'mouse' ? 'hover' : 'idle'));
  el.addEventListener('pointercancel', () => pass('idle'));
  el.addEventListener(
    'keydown',
    (e) => (e.key == ' ' || e.key == 'Enter') && e.target == el && pass('press'),
  );
  el.addEventListener('keyup', () => passing == 'press' && pass('focus'));
  el.addEventListener(
    'focusin',
    () => el.matches(':focus-visible, :has(:focus-visible)') && pass('focus'),
  );
  el.addEventListener('focusout', () => passing == 'focus' && pass('idle'));
  const api = {
    get state() {
      return el.dataset.state;
    },
    // The state a chip above the stage is holding, if any
    get forced() {
      return forced;
    },
    set(s) {
      clearTimeout(t);
      held = s && s != 'idle' ? s : null;
      write();
      if (settle[s]) t = later(settle[s], () => held == s && api.set(null));
    },
    force(s) {
      forced = s && s != 'live' ? s : null;
      write();
    },
    enter(cb) {
      el.dataset.state = 'enter';
      later(RM ? 0 : 400, () => (write(), cb && cb()));
    },
    leave(cb) {
      el.dataset.state = 'leave';
      later(RM ? 0 : 320, () => cb && cb());
    },
  };
  el.__life = api;
  el.dataset.life = '';
  write();
  return api;
};

// How far a design reaches above and below its own top edge, counting every popover it can open
// (menus, calendars, tips), so the frame can keep room for them. Hidden popovers are shown for
// one synchronous measure, unseen, then hidden again; parts the design clips are left out.
const isPlaced = (n) => /absolute|fixed/.test(getComputedStyle(n).position);
const reach = (el) => {
  const top = el.getBoundingClientRect().top,
    shut = [...el.querySelectorAll('[hidden]')].filter(isPlaced),
    css = shut.map((n) => n.style.cssText);
  // Unseen, and at full size: an entrance animation would measure it mid-scale.
  shut.forEach(
    (n) => ((n.hidden = false), (n.style.visibility = 'hidden'), (n.style.animation = 'none')),
  );
  const clipped = (n) => {
    for (let p = n.parentElement; p; p = p.parentElement) {
      if (getComputedStyle(p).overflow != 'visible') return true;
      if (p == el) return false;
    }
    return false;
  };
  let up = 0,
    down = el.offsetHeight;
  for (const n of el.querySelectorAll('*')) {
    if (!isPlaced(n) || clipped(n)) continue;
    const r = n.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    up = Math.max(up, top - r.top);
    down = Math.max(down, r.bottom - top);
  }
  shut.forEach((n, i) => ((n.hidden = true), (n.style.cssText = css[i])));
  return { up, down };
};
// Keep a design's top edge where it started. The frame centres a design, with room kept for its popovers, when it starts; after
// that, a design that grows (a menu opening, a list filling) grows downwards, so the control
// that was just used stays under the pointer instead of the whole design rising to recentre.
// A design that fills the frame itself (position: absolute) is left alone.
const anchor = (stage) => {
  const el = [...stage.children].find((e) => !e.matches('.hint, .states, script, style'));
  if (!el || getComputedStyle(el).position == 'absolute') return;
  const pad = parseFloat(getComputedStyle(stage).paddingBottom),
    { up, down } = reach(el);
  stage.style.paddingTop = Math.max(pad + up, (stage.clientHeight - up - down) / 2 + up) + 'px';
  stage.classList.add('anchored');
};
// The rows under a design. The first lists Live and each declared state; pressing one holds
// every lifecycle element on the stage in that state. The second lists the looks a design
// offers for the chosen state (for example several hover treatments); pressing one applies it.
const lifeBar = (bar, stage, states, looks = {}) => {
  bar.innerHTML = `<div class="st">${['live', ...states]
    .map(
      (s) => `<button type="button" data-force="${s}" aria-pressed="${s == 'live'}">${s}</button>`,
    )
    .join('')}</div><div class="lk" aria-live="polite"></div>`;
  const st = q(bar, '.st'),
    lk = q(bar, '.lk'),
    els = () => qa(stage, '[data-life]');
  const showLooks = (s) => {
    const L = looks[s] || [];
    const cur = els()[0]?.getAttribute('data-' + s) || L[0];
    lk.innerHTML = L.length
      ? `<span>${L.length} looks</span>` +
        L.map(
          (l) => `<button type="button" data-look="${l}" aria-pressed="${l == cur}">${l}</button>`,
        ).join('')
      : `<span>${s == 'live' ? 'Use it, or pick a state above' : 'One look for this state'}</span>`;
  };
  st.addEventListener('click', (e) => {
    const b = e.target.closest('[data-force]');
    if (!b) return;
    qa(st, 'button').forEach((x) => x.setAttribute('aria-pressed', x == b));
    els().forEach((el) => el.__life && el.__life.force(b.dataset.force));
    showLooks(b.dataset.force);
  });
  lk.addEventListener('click', (e) => {
    const b = e.target.closest('[data-look]'),
      s = q(st, '[aria-pressed=true]').dataset.force;
    if (!b) return;
    qa(lk, 'button').forEach((x) => x.setAttribute('aria-pressed', x == b));
    els().forEach((el) => {
      el.setAttribute('data-' + s, b.dataset.look);
      // Replay the state so the new look plays from the start
      el.__life.force('idle');
      requestAnimationFrame(() => requestAnimationFrame(() => el.__life.force(s)));
    });
  });
  showLooks('live');
};
// Default look for every state that offers several
const lookDefaults = (el, looks = {}) =>
  Object.entries(looks).forEach(
    ([s, L]) => el.hasAttribute('data-' + s) || el.setAttribute('data-' + s, L[0]),
  );
