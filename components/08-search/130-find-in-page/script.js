UI.push({
  id: 'find-in-page',
  title: 'Find in page bar',
  desc: 'Every match is highlighted, the current one stands out and scrolls into view, and Enter or Shift+Enter steps through them.',
  html: `<div class="find-in-page"><div class="bar">${ic('search', 14, 2)}<input aria-label="Find in page" value="light" autocomplete="off"><output aria-live="polite"></output><button class="p" aria-label="Previous match">${ic('chD', 14, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><button class="n" aria-label="Next match">${ic('chD', 14, 2.5)}</button></div><div class="txt" tabindex="0"></div></div>`,
  init(r) {
    const T =
        'Good interfaces use light the way rooms do. Morning light is soft, so the first screen should feel light too. Highlights guide the eye; a light touch on colour keeps the focus on content. When everything is lit, nothing is. Use light sparingly and with intent, and let shadows rest.',
      i = q(r, 'input'),
      tx = q(r, '.txt'),
      o = q(r, 'output');
    let cur = 0,
      n = 0;
    const draw = () => {
      const v = i.value.trim();
      if (!v) {
        tx.textContent = T;
        o.textContent = '';
        n = 0;
        return;
      }
      const re = new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      let k = 0;
      tx.innerHTML = escH(T).replace(re, (m) => `<mark data-k="${k++}">${m}</mark>`);
      n = k;
      cur = n ? clamp(cur, 0, n - 1) : 0;
      o.textContent = n ? `${cur + 1} of ${n}` : '0 of 0';
      const c = q(tx, `mark[data-k="${cur}"]`);
      if (c) {
        c.classList.add('cur');
        c.scrollIntoView?.({ block: 'nearest' });
      }
    };
    const step = (d) => {
      if (n) {
        cur = (cur + d + n) % n;
        draw();
      }
    };
    i.oninput = () => {
      cur = 0;
      draw();
    };
    i.onkeydown = (e) => {
      if (e.key == 'Enter') {
        e.preventDefault();
        step(e.shiftKey ? -1 : 1);
      }
    };
    q(r, '.n').onclick = () => step(1);
    q(r, '.p').onclick = () => step(-1);
    draw();
  },
});
