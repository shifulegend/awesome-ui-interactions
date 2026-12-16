UI.push({
  id: 'people-chips',
  title: 'People chips',
  desc: 'Picking a person swaps their initials for a tick and inverts the chip.',
  html: `<div class="people-chips" role="group" aria-label="Share with">${[
    ['Asha Rao', '#e6261f'],
    ['Dev Mehta', '#0a5cff'],
    ['Lina Ortiz', '#ffb400'],
    ['Sam Lee', '#8a5cf6'],
  ]
    .map(
      ([n, c]) =>
        `<button aria-pressed="false"><i style="background:${c}" aria-hidden="true">${n
          .split(' ')
          .map((x) => x[0])
          .join('')}${ic('check', 14, 3)}</i>${n}</button>`,
    )
    .join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () =>
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true')),
    );
  },
});
