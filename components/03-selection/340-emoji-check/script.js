UI.push({
  id: 'emoji-check',
  title: 'Emoji check',
  desc: 'Each item gets its own emoji instead of a tick, popping in with a bounce.',
  html: `<div class="emoji-check">${[
    ['Gym', '💪'],
    ['Read 20 pages', '📚'],
    ['Drink water', '💧'],
    ['Sleep by 11', '😴'],
  ]
    .map(
      ([t, e]) =>
        `<button role="checkbox" aria-checked="false"><i data-e="${e}" aria-hidden="true"></i>${t}</button>`,
    )
    .join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () =>
          b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true')),
    );
  },
});
