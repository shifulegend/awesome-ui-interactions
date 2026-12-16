UI.push({
  id: 'drag-reorder',
  title: 'Drag reorder',
  desc: 'Drag a row by its grip and the others slide out of the way.',
  html: `<ul class="drag-reorder" aria-label="Priority order">${['Fix login bug', 'Write changelog', 'Update docs', 'Plan sprint'].map((t) => `<li><button class="gp" aria-label="Move ${t}. Use arrow keys">${ic('grip', 18)}</button><span class="t">${t}</span><span class="nb"></span></li>`).join('')}</ul><p class="hint" aria-live="polite">Drag the grip, or focus it and press the arrow keys</p>`,
  init(r) {
    const ul = q(r, '.drag-reorder'),
      h = q(r, '.hint');
    const num = () => qa(ul, 'li').forEach((l, i) => (q(l, '.nb').textContent = i + 1));
    num();
    const H = 50;
    qa(ul, 'li').forEach((li) => {
      const g = q(li, '.gp');
      let y0 = 0,
        from = 0,
        to = 0,
        items;
      drag(g, {
        down: (e) => {
          items = qa(ul, 'li');
          from = to = items.indexOf(li);
          y0 = e.clientY;
          li.classList.add('dr');
        },
        move: (e) => {
          const dy = e.clientY - y0;
          li.style.translate = `0 ${dy}px`;
          to = clamp(from + Math.round(dy / H), 0, items.length - 1);
          items.forEach((o, i) => {
            if (o == li) return;
            let s = 0;
            if (from < to && i > from && i <= to) s = -H;
            if (from > to && i < from && i >= to) s = H;
            o.style.translate = `0 ${s}px`;
          });
        },
        up: () => {
          li.classList.remove('dr');
          items.forEach((o) => {
            o.style.transition = 'none';
            o.style.translate = '';
          });
          const ref = items[to];
          if (to != from) ul.insertBefore(li, to > from ? ref.nextSibling : ref);
          void ul.offsetWidth;
          items.forEach((o) => (o.style.transition = ''));
          num();
          h.textContent = `${q(li, '.t').textContent} moved to ${to + 1}`;
          g.focus({ preventScroll: true });
        },
      });
      g.addEventListener('keydown', (e) => {
        const d = e.key == 'ArrowUp' ? -1 : e.key == 'ArrowDown' ? 1 : 0;
        if (!d) return;
        e.preventDefault();
        const L = qa(ul, 'li'),
          i = L.indexOf(li),
          j = i + d;
        if (j < 0 || j >= L.length) return;
        ul.insertBefore(li, d > 0 ? L[j].nextSibling : L[j]);
        num();
        g.focus();
        h.textContent = `${q(li, '.t').textContent} moved to ${j + 1}`;
      });
    });
  },
});
