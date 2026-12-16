UI.push({
  id: 'double-tap-like',
  title: 'Double-tap like',
  desc: 'Double-tap the photo and a big heart pops over it while the like button below fills in.',
  html: `<div class="double-tap-like" role="img" aria-label="Photo. Double-tap to like"><svg class="big" viewBox="0 0 24 24" width="90" height="90" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z"/></svg><footer><button aria-pressed="false" aria-label="Like"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z"/></svg></button><span aria-live="polite">Double-tap the photo</span></footer></div>`,
  init(r) {
    const w = q(r, '.double-tap-like'),
      h = q(w, '.big'),
      b = q(w, 'footer button'),
      s = q(w, 'footer span');
    const set = (on) => {
      b.setAttribute('aria-pressed', on);
      s.textContent = on ? 'You liked this' : 'Double-tap the photo';
    };
    w.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      set(true);
      h.classList.remove('go');
      void h.offsetWidth;
      h.classList.add('go');
    });
    b.onclick = () => set(b.getAttribute('aria-pressed') != 'true');
  },
});
