UI.push({
  id: 'scrub-number',
  title: 'Drag the label to scrub',
  desc: 'Drag sideways on a field’s label to nudge its number up or down, as in design tools; arrow keys work too.',
  html: `<div class="scrub-number">${[
    ['Width', 320, 'px'],
    ['Radius', 12, 'px'],
    ['Opacity', 80, '%'],
  ]
    .map(
      ([t, v, u]) =>
        `<div class="f"><span class="lb" aria-hidden="true">${t} ⇔</span><input aria-label="${t} in ${u}" value="${v}" inputmode="numeric" data-u="${u}"></div>`,
    )
    .join('')}<small>Drag a label left or right</small></div>`,
  init(r) {
    qa(r, '.f').forEach((f) => {
      const lb = q(f, '.lb'),
        i = q(f, 'input'),
        max = i.dataset.u == '%' ? 100 : 2000;
      let x0, v0;
      const set = (v) => (i.value = clamp(Math.round(v), 0, max));
      drag(lb, {
        down: (e) => {
          x0 = e.clientX;
          v0 = +i.value || 0;
        },
        move: (e) => set(v0 + (e.clientX - x0) * (e.shiftKey ? 5 : 1)),
      });
      i.addEventListener('keydown', (e) => {
        const d = e.key == 'ArrowUp' ? 1 : e.key == 'ArrowDown' ? -1 : 0;
        if (d) {
          e.preventDefault();
          set((+i.value || 0) + d * (e.shiftKey ? 10 : 1));
        }
      });
    });
  },
});
