UI.push({
  id: 'typeahead-menu',
  title: 'Type to jump in a menu',
  desc: 'With the menu focused, typing letters jumps to the first matching item, and shortcut keys are shown on the right.',
  html: `<div class="typeahead-menu" role="menu" aria-label="Insert">${[
    ['Table', '⌘⌥T'],
    ['Text box', '⌘⌥X'],
    ['Image', '⌘⌥I'],
    ['Chart', '⌘⌥C'],
    ['Checklist', '⌘⇧9'],
    ['Code block', '⌘⌥K'],
    ['Divider', '⌘⌥-'],
  ]
    .map(
      ([n, k], j) =>
        `<button role="menuitem" tabindex="${j ? -1 : 0}">${n}<kbd>${k}</kbd></button>`,
    )
    .join('')}<small aria-live="polite">Focus the menu and type “ch”</small></div>`,
  init(r) {
    const I = qa(r, '[role=menuitem]'),
      s = q(r, 'small');
    let buf = '',
      t;
    r.addEventListener('keydown', (e) => {
      const i = I.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        I[(i + (e.key == 'ArrowDown' ? 1 : -1) + I.length) % I.length].focus();
        return;
      }
      if (e.key.length == 1 && /\S/.test(e.key)) {
        buf += e.key.toLowerCase();
        clearTimeout(t);
        t = setTimeout(() => {
          buf = '';
          s.textContent = 'Focus the menu and type “ch”';
        }, 700);
        const hit = I.find((x) => x.firstChild.textContent.toLowerCase().startsWith(buf));
        s.textContent = `Typed “${buf}”` + (hit ? '' : ': no match');
        if (hit) {
          I.forEach((x) => x.firstChild.textContent && (x.innerHTML = x.innerHTML));
          hit.focus();
        }
      }
    });
    I.forEach(
      (x) =>
        (x.onclick = () => {
          s.textContent = 'Inserted ' + x.firstChild.textContent;
        }),
    );
  },
});
