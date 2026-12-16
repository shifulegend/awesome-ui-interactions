UI.push({
  id: 'fill-from-click-check',
  title: 'Fill from the tap',
  desc: 'Checking a row floods it with colour outwards from the spot you tapped.',
  html: `<div class="fill-from-click-check">${['Pack charger', 'Print tickets', 'Lock windows'].map((t) => `<button role="checkbox" aria-checked="false"><i aria-hidden="true">${ic('check', 12, 3)}</i>${t}</button>`).join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach((b) =>
      b.addEventListener('click', (e) => {
        const R = b.getBoundingClientRect();
        b.style.setProperty('--x', (e.clientX ? e.clientX - R.left : 20) + 'px');
        b.style.setProperty('--y', (e.clientY ? e.clientY - R.top : R.height / 2) + 'px');
        b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
      }),
    );
  },
});
