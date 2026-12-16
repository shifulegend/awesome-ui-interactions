UI.push({
  id: 'tri-state-tree',
  title: 'Tri-state tree',
  desc: 'Ticking some children puts the parent in a half state, and ticking the parent ticks them all.',
  html: `<div class="tri-state-tree"><label><input type="checkbox" class="p"> <b>Photos</b></label><ul>${['2024 trip', 'Family', 'Screenshots'].map((t) => `<li><label><input type="checkbox" class="c"> ${t}</label></li>`).join('')}</ul></div>`,
  init(r) {
    const p = q(r, '.p'),
      cs = qa(r, '.c');
    p.onchange = () => cs.forEach((c) => (c.checked = p.checked));
    cs.forEach(
      (c) =>
        (c.onchange = () => {
          const n = cs.filter((c) => c.checked).length;
          p.checked = n == cs.length;
          p.indeterminate = n > 0 && n < cs.length;
        }),
    );
  },
});
