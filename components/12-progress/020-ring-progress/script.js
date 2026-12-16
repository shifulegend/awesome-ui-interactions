UI.push({
  id: 'ring-progress',
  title: 'Ring progress',
  desc: 'A ring fills as the number counts up, then turns green at 100.',
  html: `<div class="col"><div class="ring-progress"><svg width="130" height="130" viewBox="0 0 130 130" aria-hidden="true"><circle class="bg" cx="65" cy="65" r="56" fill="none" stroke-width="10"/><circle class="fg" cx="65" cy="65" r="56" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="351.86" stroke-dashoffset="351.86"/></svg><b role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">0%</b></div><button class="btn g">Start again</button></div>`,
  init(r) {
    const w = q(r, '.ring-progress'),
      fg = q(r, '.fg'),
      b = q(r, 'b');
    let t;
    const run = () => {
      clearInterval(t);
      let p = 0;
      w.classList.remove('ok');
      t = setInterval(() => {
        p = Math.min(100, p + Math.ceil(Math.random() * 4));
        fg.style.strokeDashoffset = 351.86 * (1 - p / 100);
        b.textContent = p + '%';
        b.setAttribute('aria-valuenow', p);
        if (p >= 100) {
          clearInterval(t);
          w.classList.add('ok');
        }
      }, 45);
    };
    q(r, 'button').onclick = run;
    r.addEventListener('seen', run);
  },
});
