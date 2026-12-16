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
const P = {
  bin: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  arR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arU: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arD: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  chD: '<path d="m6 9 6 6 6-6"/>',
  chR: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  send: '<path d="M5 12 20 4l-4 16-4-6z"/><path d="m12 14 8-10"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.5M20 3.5v5h-5"/>',
  pin: '<path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  thumb:
    '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.6 6.5A2 2 0 0 1 17.4 20H7"/>',
  book: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  clip: '<path d="M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.4 3.4 0 0 1 4.9 4.9L9.9 17.4a1.8 1.8 0 0 1-2.6-2.6L15 7.2"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  home: '<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spk: '<path d="M4 9.5h4l5-4v13l-5-4H4z"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  up: '<path d="M12 4v16M5 11l7-7 7 7"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  sparkle:
    '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
};
const ic = (k, s = 20, w = 2) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
const drag = (el, { down, move, up }) => {
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    let o = down && down(e);
    if (o === false) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch (_) {}
    const mv = (ev) => move && move(ev),
      u = (ev) => {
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
