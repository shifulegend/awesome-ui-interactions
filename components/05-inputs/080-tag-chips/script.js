UI.push({
  id: 'tag-chips',
  title: 'Tag chips',
  desc: 'Enter or comma turns text into a chip; backspace removes the last one.',
  html: `<div class="tag-chips"><input type="text" placeholder="Add a tag" aria-label="Add a tag"></div><p class="hint">Try typing python, then Enter</p>`,
  init(r) {
    const w = q(r, '.tag-chips'),
      i = q(r, 'input');
    const add = (t) => {
      t = t.trim();
      if (!t || qa(w, '.tg').some((x) => x.dataset.t == t.toLowerCase())) return;
      const s = document.createElement('span');
      s.className = 'tg';
      s.dataset.t = t.toLowerCase();
      s.textContent = t;
      const b = document.createElement('button');
      b.innerHTML = ic('x', 14, 2.6);
      b.setAttribute('aria-label', 'Remove ' + t);
      b.onclick = () => rm(s);
      s.append(b);
      w.insertBefore(s, i);
    };
    const rm = (s) => {
      s.classList.add('out');
      later(RM ? 0 : 180, () => s.remove());
      i.focus();
    };
    ['research', 'draft'].forEach(add);
    w.onclick = (e) => {
      if (e.target == w) i.focus();
    };
    i.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' || e.key == ',') {
        e.preventDefault();
        add(i.value);
        i.value = '';
      } else if (e.key == 'Backspace' && !i.value) {
        const t = qa(w, '.tg:not(.out)').pop();
        t && rm(t);
      }
    });
  },
});
