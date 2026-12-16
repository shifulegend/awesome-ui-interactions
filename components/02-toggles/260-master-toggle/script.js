UI.push({
  id: 'master-toggle',
  title: 'Master toggle',
  desc: 'One switch flips every switch below it in a quick cascade, and shows a middle state when they differ.',
  html: `<div class="master-toggle"><div><span>All alerts</span><button role="switch" aria-checked="false" aria-label="All alerts" class="m"></button></div>${['Mentions', 'Replies', 'Reminders', 'News'].map((t) => `<div><span>${t}</span><button role="switch" aria-checked="false" aria-label="${t}"></button></div>`).join('')}</div>`,
  init(r) {
    const m = q(r, '.m'),
      cs = qa(r, 'button:not(.m)');
    const sync = () => {
      const n = cs.filter((c) => c.getAttribute('aria-checked') == 'true').length;
      m.setAttribute('aria-checked', n == 0 ? 'false' : n == cs.length ? 'true' : 'mixed');
    };
    cs.forEach(
      (c) =>
        (c.onclick = () => {
          c.setAttribute('aria-checked', c.getAttribute('aria-checked') != 'true');
          sync();
        }),
    );
    m.onclick = () => {
      const to = m.getAttribute('aria-checked') != 'true';
      m.setAttribute('aria-checked', to);
      cs.forEach((c, i) => later(RM ? 0 : i * 70, () => c.setAttribute('aria-checked', to)));
    };
  },
});
