UI.push({
  id: 'vote-arrows',
  title: 'Up and down votes',
  desc: 'Vote up or down; the arrow hops, takes its colour, and the score rolls to the new number.',
  html: `<div class="vote-arrows"><button class="u" aria-pressed="false" aria-label="Upvote">${ic('arU', 22, 2.5)}</button><div class="n" aria-live="polite"><span>412</span></div><button class="d" aria-pressed="false" aria-label="Downvote" style="--j:5px">${ic('arD', 22, 2.5)}</button></div>`,
  init(r) {
    const u = q(r, '.u'),
      d = q(r, '.d'),
      n = q(r, '.n');
    let v = 0;
    const show = (from, to) => {
      const s = document.createElement('span');
      s.textContent = 412 + to;
      n.innerHTML = '';
      n.append(s);
      if (!RM && s.animate)
        s.animate(
          [{ transform: `translateY(${to > from ? 100 : -100}%)` }, { transform: 'none' }],
          { duration: 250, easing: 'ease-out' },
        );
    };
    const set = (x) => {
      const o = v;
      v = v == x ? 0 : x;
      u.setAttribute('aria-pressed', v == 1);
      d.setAttribute('aria-pressed', v == -1);
      show(o, v);
    };
    u.onclick = () => set(1);
    d.onclick = () => set(-1);
  },
});
