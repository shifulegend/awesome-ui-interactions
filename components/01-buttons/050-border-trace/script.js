UI.push({
  id: 'border-trace',
  title: 'Border trace',
  desc: 'A blue line runs around the edge of the button on hover.',
  html: `<button class="border-trace"><svg aria-hidden="true"><rect class="b" x="1" y="1" rx="12"/><rect class="t" x="1" y="1" rx="12" pathLength="1"/></svg>View details</button>`,
  init(r) {
    const b = q(r, '.border-trace'),
      rs = qa(r, 'rect');
    const fit = () =>
      rs.forEach((x) => {
        x.setAttribute('width', Math.max(b.offsetWidth - 2, 0));
        x.setAttribute('height', Math.max(b.offsetHeight - 2, 0));
      });
    const ro29 = new ResizeObserver(fit);
    ro29.observe(b);
    fit();
  },
});
