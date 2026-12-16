UI.push({
  id: 'volume-waves',
  title: 'Volume waves',
  desc: 'The speaker grows and loses sound waves with the level, and mutes at zero.',
  html: `<div class="volume-waves" data-l="2"><button class="ib" aria-label="Mute"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P.spk}<path class="w1" d="M16 9.5a3.5 3.5 0 0 1 0 5"/><path class="w2" d="M18.6 7a7 7 0 0 1 0 10"/><path class="mx" d="M16 10l4 4M20 10l-4 4"/></svg></button><div class="rng"><div class="tk"><div class="fi"></div></div><div class="kn" role="slider" tabindex="0" aria-label="Volume" aria-valuemin="0" aria-valuemax="100"></div></div></div>`,
  init(r) {
    const w = q(r, '.volume-waves'),
      fi = q(r, '.fi'),
      k = q(r, '.kn'),
      b = q(r, '.ib');
    let last = 70;
    const s = slider(q(r, '.rng'), {
      val: 70,
      on: (n) => {
        k.style.left = n + '%';
        fi.style.width = n + '%';
        k.setAttribute('aria-valuenow', n);
        w.dataset.l = n == 0 ? 0 : n < 50 ? 1 : 2;
        if (n) last = n;
        b.setAttribute('aria-label', n ? 'Mute' : 'Unmute');
      },
    });
    b.onclick = () => s.set(s.v ? 0 : last);
  },
});
