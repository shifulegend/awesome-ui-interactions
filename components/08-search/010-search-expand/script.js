UI.push({
  id: 'search-expand',
  title: 'Search expand',
  desc: 'A round search button widens into a field with a slight overshoot.',
  html: `<div class="search-expand"><button aria-label="Open search" aria-expanded="false">${ic('search', 20)}</button><input type="text" placeholder="Search products" aria-label="Search products" tabindex="-1"><kbd>⌘K</kbd></div>`,
  init(r) {
    const w = q(r, '.search-expand'),
      b = q(r, 'button'),
      i = q(r, 'input');
    const set = (v) => {
      w.classList.toggle('op', v);
      b.setAttribute('aria-expanded', v);
      i.tabIndex = v ? 0 : -1;
      if (v) later(RM ? 0 : 180, () => i.focus({ preventScroll: true }));
      else i.value = '';
    };
    b.onclick = () => set(!w.classList.contains('op'));
    i.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        set(false);
        b.focus();
      }
    });
    i.addEventListener('blur', () => {
      if (!i.value)
        later(120, () => {
          if (document.activeElement != b) set(false);
        });
    });
  },
});
