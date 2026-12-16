UI.push({
  id: 'view-switch',
  title: 'Grid and list switch',
  desc: 'The icon rearranges its own squares into rows as the content below switches layout.',
  html: `<div class="view-switch" data-v="grid"><button aria-label="Show as list" aria-pressed="false"><i aria-hidden="true"><b></b><b></b><b></b><b></b></i></button><div class="l">${'<span></span>'.repeat(4)}</div></div>`,
  init(r) {
    const w = q(r, '.view-switch'),
      b = q(w, 'button'),
      l = q(w, '.l');
    b.onclick = () => {
      const list = w.dataset.v == 'grid';
      const f = qa(l, 'span').map((s) => s.getBoundingClientRect());
      w.dataset.v = list ? 'list' : 'grid';
      b.setAttribute('aria-pressed', list);
      b.setAttribute('aria-label', list ? 'Show as grid' : 'Show as list');
      if (RM) return;
      qa(l, 'span').forEach((s, i) => {
        const t = s.getBoundingClientRect();
        if (!s.animate) return;
        s.animate(
          [
            {
              transform: `translate(${f[i].left - t.left}px,${f[i].top - t.top}px) scale(${f[i].width / t.width},${f[i].height / t.height})`,
              transformOrigin: '0 0',
            },
            { transform: 'none', transformOrigin: '0 0' },
          ],
          { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' },
        );
      });
    };
  },
});
