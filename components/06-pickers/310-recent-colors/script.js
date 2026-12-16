UI.push({
  id: 'recent-colors',
  title: 'Recent colours row',
  desc: 'Colours you add from the custom picker slide into the front of a short recent row; the oldest drops off the end.',
  html: `<div class="recent-colors"><span>Recent</span><div class="g" role="group" aria-label="Recent colours"></div><div class="add"><label aria-label="Add a custom colour">${ic('plus', 12, 2.5)}<input type="color" value="#20b486"></label><span>Custom colour</span></div><div class="sel" aria-live="polite"><i></i><span></span></div></div>`,
  init(r) {
    const g = q(r, '.g'),
      sel = q(r, '.sel'),
      inp = q(r, 'input');
    let R = ['#0a5cff', '#e6261f', '#ffb400', '#8a5cf6', '#111111'],
      cur = R[0],
      fresh = '';
    const draw = () => {
      g.innerHTML = R.map(
        (c) =>
          `<button style="--c:${c}" aria-label="${c}" aria-pressed="${c == cur}" class="${c == fresh ? 'new' : ''}" data-c="${c}"></button>`,
      ).join('');
      sel.style.setProperty('--c', cur);
      q(sel, 'span').textContent = cur.toUpperCase();
    };
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        cur = b.dataset.c;
        fresh = '';
        draw();
      }
    };
    inp.onchange = () => {
      const c = inp.value;
      R = [c, ...R.filter((x) => x != c)].slice(0, 7);
      cur = fresh = c;
      draw();
    };
    draw();
  },
});
