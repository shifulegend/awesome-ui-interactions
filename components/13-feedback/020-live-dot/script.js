UI.push({
  id: 'live-dot',
  title: 'Live dot',
  desc: 'A status dot sends out a soft ping while live; tap it to change status.',
  html: `<button class="live-dot" aria-live="polite"><span class="d"><i></i><i></i></span><span class="t">Model online</span></button>`,
  init(r) {
    const b = q(r, '.live-dot'),
      t = q(r, '.t'),
      S = [
        ['', 'Model online'],
        ['bz', 'Busy, 2 in queue'],
        ['off', 'Model offline'],
      ];
    let i = 0;
    b.onclick = () => {
      i = (i + 1) % 3;
      b.className = 'live-dot ' + S[i][0];
      t.textContent = S[i][1];
    };
  },
});
