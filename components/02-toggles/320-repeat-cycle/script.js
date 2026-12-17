UI.push({
  id: 'repeat-cycle',
  title: 'Repeat cycle',
  desc: 'One button steps through repeat off, repeat all and repeat one, with a small badge for the last.',
  html: `<div class="repeat-cycle-box"><div class="repeat-cycle" data-m="0"><button aria-label="Repeat: off"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l3 3-3 3M3 11V9a4 4 0 0 1 4-4h13M7 22l-3-3 3-3M21 13v2a4 4 0 0 1-4 4H4"/></svg><b aria-hidden="true">1</b></button><span aria-live="polite">Repeat off</span></div></div>`,
  init(r) {
    const w = q(r, '.repeat-cycle'),
      b = q(w, 'button'),
      s = q(w, 'span'),
      L = ['Repeat off', 'Repeat all', 'Repeat one'];
    b.onclick = () => {
      const m = (+w.dataset.m + 1) % 3;
      w.dataset.m = m;
      s.textContent = L[m];
      b.setAttribute('aria-label', 'Repeat: ' + L[m].slice(7));
      b.classList.toggle('spin');
    };
  },
});
