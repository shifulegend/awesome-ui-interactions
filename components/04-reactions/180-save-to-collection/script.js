UI.push({
  id: 'save-to-collection',
  title: 'Save to a collection',
  desc: 'Saving opens a short list of collections; ticking one saves it there and the button remembers.',
  html: `<div class="save-to-collection"><button aria-expanded="false" aria-haspopup="true">${ic('book', 16, 2)}<span>Save</span></button><ul role="menu">${['Read later', 'Recipes', 'Trip ideas'].map((t) => `<li><button role="menuitemcheckbox" aria-checked="false">${t}<span aria-hidden="true"></span></button></li>`).join('')}</ul></div>`,
  init(r) {
    const w = q(r, '.save-to-collection'),
      t = q(w, 'button'),
      s = q(t, 'span'),
      is = qa(w, 'li button');
    const open = (o) => {
      w.classList.toggle('open', o);
      t.setAttribute('aria-expanded', o);
    };
    t.onclick = () => open(!w.classList.contains('open'));
    is.forEach(
      (i) =>
        (i.onclick = () => {
          const on = i.getAttribute('aria-checked') != 'true';
          i.setAttribute('aria-checked', on);
          i.lastChild.textContent = on ? '✓' : '';
          const n = is.filter((x) => x.getAttribute('aria-checked') == 'true');
          t.classList.toggle('saved', n.length > 0);
          s.textContent = n.length
            ? n.length == 1
              ? 'Saved to ' + n[0].firstChild.textContent
              : `Saved to ${n.length}`
            : 'Save';
        }),
    );
    outside(w, () => open(false));
  },
});
