UI.push({
  id: 'icon-busy',
  title: 'Busy icon button',
  desc: 'An icon-only button swaps its icon for a spinner while it works, then flashes green.',
  html: `<div class="icon-busy">${['cloud', 'refresh', 'send'].map((k) => `<button class="ib" aria-label="${{ cloud: 'Sync', refresh: 'Reload', send: 'Send' }[k]}">${ic(k, 20)}<i></i></button>`).join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          if (b.classList.contains('busy')) return;
          b.classList.add('busy');
          b.setAttribute('aria-busy', 'true');
          later(1200, () => {
            b.classList.remove('busy');
            b.removeAttribute('aria-busy');
            b.classList.add('ok');
            later(900, () => b.classList.remove('ok'));
          });
        }),
    );
  },
});
