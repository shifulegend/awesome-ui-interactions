UI.push({
  id: 'search-hotkey',
  title: 'Press / to search',
  desc: 'The box shows its shortcut; pressing / anywhere on the card jumps into it with a quick glow, and the hint hides while you type.',
  html: `<div class="search-hotkey" tabindex="0"><div class="f">${ic('search', 16, 2)}<input aria-label="Search docs" placeholder="Search docs" aria-keyshortcuts="/" autocomplete="off"><kbd>/</kbd></div><p>Click this card, then press <b>/</b></p></div>`,
  init(r) {
    const w = q(r, '.search-hotkey'),
      f = q(r, '.f'),
      i = q(r, 'input');
    w.addEventListener('keydown', (e) => {
      if (e.key == '/' && e.target != i) {
        e.preventDefault();
        i.focus();
        f.classList.remove('flash');
        void f.offsetWidth;
        f.classList.add('flash');
      } else if (e.key == 'Escape' && e.target == i) {
        i.blur();
        w.focus();
      }
    });
  },
});
