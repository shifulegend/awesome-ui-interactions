UI.push({
  id: 'stacking-toasts',
  title: 'Stacking toasts',
  desc: 'New notices push older ones back into a neat stack; hover to fan them out.',
  html: `<div class="stacking-toasts-w"><button class="btn">Show a notice</button><div class="stacking-toasts" role="status" aria-live="polite"></div></div>`,
  init(r) {
    const st = q(r, '.stacking-toasts'),
      M = [
        ['Chat exported', 'Saved as Markdown', '#00a05a'],
        ['Model switched', 'Now using Qwen 3 32B', '#0a5cff'],
        ['Chat compacted', 'Older turns summarised', '#ffb400'],
        ['Link copied', 'Ready to paste', '#e6261f'],
      ];
    let n = 0,
      hov = false;
    const lay = () => {
      const ts = [...st.children].reverse();
      ts.forEach((t, i) => {
        const y = hov ? -i * 62 : -i * 10,
          s = hov ? 1 : 1 - i * 0.05;
        t.style.translate = `0 ${y}px`;
        t.style.scale = s;
        t.style.opacity = i > 2 ? 0 : 1;
        t.style.zIndex = 10 - i;
      });
    };
    q(r, '.btn').onclick = () => {
      const m = M[n++ % 4],
        t = document.createElement('div');
      t.className = 't in';
      t.innerHTML = `<i style="background:${m[2]}"></i><div><b></b><span></span></div>`;
      q(t, 'b').textContent = m[0];
      q(t, 'span').textContent = m[1];
      st.append(t);
      while (st.children.length > 4) st.firstChild.remove();
      lay();
      later(5000, () => {
        t.style.opacity = 0;
        later(300, () => {
          t.remove();
          lay();
        });
      });
    };
    st.addEventListener('pointerenter', () => {
      hov = true;
      lay();
    });
    st.addEventListener('pointerleave', () => {
      hov = false;
      lay();
    });
  },
});
