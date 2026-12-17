UI.push({
  id: 'hamburger-morph',
  frame: 'tall',
  title: 'Menu icon that becomes a close icon',
  desc: 'The three lines fold into an X while the menu below opens and its links fade in one after another.',
  html: `<div class="hamburger-morph"><header>Studio<button aria-expanded="false" aria-controls="hamburger-morph-n" aria-label="Menu"><i></i><i></i><i></i></button></header><nav id="hamburger-morph-n"><div>${['Work', 'About', 'Journal', 'Contact'].map((x, k) => `<a href="#" style="--k:${k}" tabindex="-1">${x}</a>`).join('')}</div></nav></div>`,
  init(r) {
    const b = q(r, 'header button'),
      n = q(r, 'nav'),
      A = qa(n, 'a');
    const set = (o) => {
      n.classList.toggle('open', o);
      b.setAttribute('aria-expanded', o);
      b.setAttribute('aria-label', o ? 'Close menu' : 'Menu');
      A.forEach((a) => (a.tabIndex = o ? 0 : -1));
    };
    b.onclick = () => set(!n.classList.contains('open'));
    A.forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          set(false);
          b.focus();
        }),
    );
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && n.classList.contains('open')) {
        set(false);
        b.focus();
      }
    });
  },
});
