UI.push({
  id: 'guarded-switch',
  title: 'Guarded switch',
  desc: 'Lift the red safety cover first, then flip the switch underneath. Closing the cover turns it off.',
  html: `<div class="guarded-switch-box"><div class="guarded-switch"><div class="base"><button class="tg" role="switch" aria-checked="false" aria-label="Launch mode" tabindex="-1" disabled></button><button class="cov" aria-expanded="false" aria-label="Lift safety cover">COVER</button></div><span aria-live="polite">Cover closed</span></div></div>`,
  init(r) {
    const w = q(r, '.guarded-switch'),
      c = q(w, '.cov'),
      t = q(w, '.tg'),
      s = q(w, 'span');
    c.onclick = () => {
      const o = !w.classList.contains('open');
      w.classList.toggle('open', o);
      c.setAttribute('aria-expanded', o);
      c.setAttribute('aria-label', o ? 'Close safety cover' : 'Lift safety cover');
      t.disabled = !o;
      t.tabIndex = o ? 0 : -1;
      if (!o) t.setAttribute('aria-checked', 'false');
      s.textContent = o ? 'Cover open' : 'Cover closed';
    };
    t.onclick = () => {
      const on = t.getAttribute('aria-checked') != 'true';
      t.setAttribute('aria-checked', on);
      s.textContent = on ? 'Armed' : 'Cover open';
    };
  },
});
