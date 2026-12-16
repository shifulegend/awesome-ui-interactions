UI.push({
  id: 'accept-decline',
  title: 'Accept or decline',
  desc: 'Each row takes a tick or a cross; picking one clears the other and styles the row to match.',
  html: `<div class="accept-decline">${['Cookies for analytics', 'Personalised ads', 'Crash reports'].map((t) => `<div class="row"><span>${t}</span><div role="group" aria-label="${t}"><button class="y" aria-pressed="false" aria-label="Allow">${ic('check', 16, 2.5)}</button><button class="n" aria-pressed="false" aria-label="Deny">${ic('x', 16, 2.5)}</button></div></div>`).join('')}</div>`,
  init(r) {
    qa(r, '.row').forEach((w) => {
      const [y, n] = qa(w, 'button');
      [y, n].forEach(
        (b) =>
          (b.onclick = () => {
            const on = b.getAttribute('aria-pressed') != 'true';
            y.setAttribute('aria-pressed', b == y && on);
            n.setAttribute('aria-pressed', b == n && on);
          }),
      );
    });
  },
});
