UI.push({
  id: 'undo-history-menu',
  frame: 'tall',
  title: 'Undo history',
  desc: 'The arrow beside Undo lists recent steps; hovering one highlights everything that would be undone back to that point.',
  html: `<div class="undo-history-menu"><div class="bar"><button class="u" aria-label="Undo">${ic('refresh', 15, 2).replace('<svg', '<svg style="scale:-1 1"')}</button><button class="h" aria-haspopup="true" aria-expanded="false" aria-label="Undo history">${ic('chD', 12, 2.5)}</button><button class="r" aria-label="Redo" disabled>${ic('refresh', 15, 2)}</button></div><ol hidden></ol><p aria-live="polite"></p></div>`,
  init(r) {
    let done = [
        ['Typed “Hello”', '2s'],
        ['Made text bold', '8s'],
        ['Inserted image', '20s'],
        ['Changed colour', '31s'],
        ['Deleted row', '1m'],
      ],
      undone = [];
    const ol = q(r, 'ol'),
      h = q(r, '.h'),
      u = q(r, '.u'),
      re = q(r, '.r'),
      p = q(r, 'p');
    const sync = () => {
      u.disabled = !done.length;
      re.disabled = !undone.length;
    };
    const draw = () => {
      ol.innerHTML =
        done
          .map(([t, a], k) => `<li data-k="${k}"><button>${t}<small>${a} ago</small></button></li>`)
          .join('') || '<li style="padding:8px;color:var(--mute)">Nothing to undo</li>';
    };
    const undoTo = (k) => {
      const n = k + 1;
      undone = [...done.slice(0, n).reverse(), ...undone];
      done = done.slice(n);
      p.textContent = `Undid ${n} step${n > 1 ? 's' : ''}`;
      sync();
    };
    const open = (x) => {
      ol.hidden = !x;
      h.setAttribute('aria-expanded', x);
      if (x) {
        draw();
        q(ol, 'button')?.focus();
      }
    };
    h.onclick = () => open(ol.hidden);
    u.onclick = () => {
      if (done.length) undoTo(0);
    };
    re.onclick = () => {
      const s = undone.shift();
      if (s) {
        done.unshift(s);
        p.textContent = 'Redid: ' + s[0];
      }
      sync();
    };
    ol.onpointerover = (e) => {
      const li = e.target.closest('li[data-k]');
      qa(ol, 'li').forEach((l) => l.classList.toggle('hl', !!li && +l.dataset.k <= +li.dataset.k));
    };
    ol.addEventListener('focusin', (e) => {
      const li = e.target.closest('li[data-k]');
      qa(ol, 'li').forEach((l) => l.classList.toggle('hl', !!li && +l.dataset.k <= +li.dataset.k));
    });
    ol.onclick = (e) => {
      const li = e.target.closest('li[data-k]');
      if (li) {
        undoTo(+li.dataset.k);
        open(false);
        h.focus();
      }
    };
    ol.onkeydown = (e) => {
      const B = qa(ol, 'button'),
        i = B.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        B[clamp(i + (e.key == 'ArrowDown' ? 1 : -1), 0, B.length - 1)]?.focus();
      } else if (e.key == 'Escape') {
        open(false);
        h.focus();
      }
    };
    outside(r, () => {
      if (!ol.hidden) open(false);
    });
    sync();
  },
});
