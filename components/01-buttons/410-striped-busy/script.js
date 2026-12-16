UI.push({
  id: 'striped-busy',
  title: 'Striped busy state',
  desc: 'Diagonal stripes march across the button while the work runs.',
  html: `<button class="striped-busy">Run report</button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => {
      if (b.classList.contains('busy')) return;
      b.classList.add('busy');
      b.textContent = 'Running…';
      b.setAttribute('aria-busy', 'true');
      later(2200, () => {
        b.classList.remove('busy');
        b.removeAttribute('aria-busy');
        b.textContent = 'Run again';
      });
    };
  },
});
