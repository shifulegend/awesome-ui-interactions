UI.push({
  id: 'smooth-accordion',
  title: 'Smooth accordion',
  desc: 'Panels open to their natural height and the chevron turns over.',
  html: `<div class="smooth-accordion">${[
    [
      'What is auto-compaction?',
      'When a chat nears the model limit, older turns are summarised so the conversation keeps going.',
    ],
    ['Does it work offline?', 'Yes, with any local model that speaks the OpenAI format.'],
    ['Where are logs kept?', 'In timestamped files next to the chat database.'],
  ]
    .map(
      ([a, b], i) =>
        `<div class="it"><button aria-expanded="${i == 0}">${a}${ic('chD', 18)}</button><div class="bd"><div><p>${b}</p></div></div></div>`,
    )
    .join('')}</div>`,
  init(r) {
    qa(r, '.smooth-accordion button').forEach(
      (b) =>
        (b.onclick = () => {
          const v = b.getAttribute('aria-expanded') != 'true';
          qa(r, '.smooth-accordion button').forEach((x) => x.setAttribute('aria-expanded', false));
          b.setAttribute('aria-expanded', v);
        }),
    );
  },
});
