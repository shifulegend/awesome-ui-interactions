UI.push({
  id: 'custom-select',
  title: 'Custom select',
  desc: 'A dropdown with a sliding check, arrow keys and type to jump.',
  html: `<div class="custom-select"><button class="tr" aria-haspopup="listbox" aria-expanded="false"><span>Tone: Friendly</span>${ic('chD', 18)}</button><ul role="listbox" tabindex="-1" aria-label="Tone">${['Friendly', 'Formal', 'Concise', 'Playful', 'Technical'].map((t, i) => `<li role="option" id="custom-select-o${i}" aria-selected="${i == 0}">${t}${ic('check', 16, 2.6)}</li>`).join('')}</ul></div>`,
  init(r) {
    const w = q(r, '.custom-select'),
      tr = q(r, '.tr'),
      ul = q(r, 'ul'),
      its = qa(r, 'li');
    let a = 0;
    const act = (i) => {
      a = i;
      its.forEach((x, k) => x.classList.toggle('ac', k == i));
      ul.setAttribute('aria-activedescendant', its[i].id);
    };
    const op = (v) => {
      w.classList.toggle('op', v);
      tr.setAttribute('aria-expanded', v);
      if (v) {
        act(its.findIndex((x) => x.getAttribute('aria-selected') == 'true'));
        ul.focus();
      }
    };
    const pick = (i) => {
      its.forEach((x, k) => x.setAttribute('aria-selected', k == i));
      q(tr, 'span').textContent = 'Tone: ' + its[i].textContent;
      op(false);
      tr.focus();
    };
    tr.onclick = () => op(!w.classList.contains('op'));
    its.forEach((x, i) => {
      x.onpointerenter = () => act(i);
      x.onclick = () => pick(i);
    });
    ul.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowDown') {
        e.preventDefault();
        act(Math.min(a + 1, 4));
      } else if (e.key == 'ArrowUp') {
        e.preventDefault();
        act(Math.max(a - 1, 0));
      } else if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        op(false);
        tr.focus();
      } else if (e.key.length == 1) {
        const i = its.findIndex((x) => x.textContent.toLowerCase().startsWith(e.key.toLowerCase()));
        if (i >= 0) act(i);
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!w.contains(e.target)) w.classList.contains('op') && op(false);
    });
  },
});
