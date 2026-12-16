UI.push({
  id: 'quick-settings-menu',
  title: 'Menu of switches',
  desc: 'A dropdown whose items are switches, so you can change several settings without it closing; the subtitle says what each one is doing now.',
  html: `<div class="quick-settings-menu" role="group" aria-label="Quick settings">${[
    ['Do not disturb', 'Notifications are on', 'Notifications are paused', 0],
    ['Compact view', 'Comfortable spacing', 'Tighter rows', 0],
    ['Auto-save', 'Saving as you type', 'Save by hand', 1],
  ]
    .map(
      ([n, off, on, c]) =>
        `<label><span>${n}<small data-on="${on}" data-off="${off}">${c ? on : off}</small></span><span class="sw"><input type="checkbox" role="switch" ${c ? 'checked' : ''}><i></i></span></label>`,
    )
    .join('<hr>')}</div>`,
  init(r) {
    qa(r, 'input').forEach(
      (i) =>
        (i.onchange = () => {
          const s = q(i.closest('label'), 'small');
          s.textContent = i.checked ? s.dataset.on : s.dataset.off;
        }),
    );
  },
});
