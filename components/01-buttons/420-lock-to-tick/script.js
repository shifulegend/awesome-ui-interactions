UI.push({
  id: 'lock-to-tick',
  title: 'Lock to tick',
  desc: 'A pay button: the padlock opens, spins while it charges, and lands on a tick.',
  html: `<button class="lock-to-tick"><svg class="lk" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path class="sh" d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span class="ring"></span><span class="t">Pay $24.00</span></button>`,
  init(r) {
    const b = q(r, 'button'),
      t = q(b, '.t'),
      lk = q(b, '.lk');
    let busy = 0;
    b.onclick = () => {
      if (busy) return;
      busy = 1;
      b.classList.add('open');
      later(300, () => {
        b.classList.add('busy');
        t.textContent = 'Paying…';
      });
      later(1600, () => {
        b.classList.remove('busy', 'open');
        b.classList.add('ok');
        lk.innerHTML = P.check;
        t.textContent = 'Paid';
      });
      later(3400, () => {
        b.classList.remove('ok');
        lk.innerHTML =
          '<rect x="5" y="11" width="14" height="10" rx="2"/><path class="sh" d="M8 11V8a4 4 0 0 1 8 0v3"/>';
        t.textContent = 'Pay $24.00';
        busy = 0;
      });
    };
  },
});
