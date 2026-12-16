UI.push({
  id: 'follow-state',
  title: 'Follow state',
  desc: 'Follow rolls to Following, and hovering it offers Unfollow.',
  html: `<button class="follow-state" aria-pressed="false"><span class="a">${ic('plus', 16, 2.6)}Follow</span><span class="b">${ic('check', 16, 2.6)}Following</span><span class="c">Unfollow</span></button>`,
  init(r) {
    const b = q(r, '.follow-state');
    b.onclick = () => {
      const on = !b.classList.contains('f');
      b.classList.toggle('f', on);
      b.classList.remove('hv');
      b.setAttribute('aria-pressed', on);
    };
    b.onpointerenter = () => {
      if (b.classList.contains('f') && !b.justSet) b.classList.add('hv');
    };
    b.onpointerleave = () => b.classList.remove('hv');
  },
});
