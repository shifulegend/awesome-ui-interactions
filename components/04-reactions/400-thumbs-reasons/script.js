UI.push({
  id: 'thumbs-reasons',
  title: 'Thumbs down with reasons',
  desc: 'A thumbs down opens a row of quick reasons that fade in one after another, so the feedback is useful.',
  html: `<div class="thumbs-reasons"><div class="row"><span>Was this answer right?</span><button aria-pressed="false" aria-label="Good answer" style="--c:var(--green)">${ic('thumb', 16, 2)}</button><button aria-pressed="false" aria-label="Bad answer" style="--c:var(--red)"><span style="rotate:180deg;display:grid">${ic('thumb', 16, 2)}</span></button></div><div class="why"><div role="group" aria-label="What went wrong?">${['Wrong facts', 'Too long', 'Off topic', 'Unsafe', 'Other'].map((t, i) => `<button aria-pressed="false" tabindex="-1" style="transition-delay:${i * 40}ms">${t}</button>`).join('')}</div></div></div>`,
  init(r) {
    const w = q(r, '.thumbs-reasons'),
      [u, d] = qa(w, '.row button'),
      rs = qa(w, '.why button');
    const set = (b) => {
      const on = b.getAttribute('aria-pressed') != 'true';
      u.setAttribute('aria-pressed', b == u && on);
      d.setAttribute('aria-pressed', b == d && on);
      const o = b == d && on;
      w.classList.toggle('open', o);
      rs.forEach((x) => (x.tabIndex = o ? 0 : -1));
    };
    u.onclick = () => set(u);
    d.onclick = () => set(d);
    rs.forEach(
      (x) =>
        (x.onclick = () =>
          x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') != 'true')),
    );
  },
});
