UI.push({
  id: 'shape-morph-check',
  title: 'Circle to square check',
  desc: 'An empty circle turns a quarter and becomes a filled rounded square when checked.',
  html: `<div class="shape-morph-check">${['One', 'Two', 'Three'].map((t) => `<button role="checkbox" aria-checked="false" aria-label="${t}">${ic('check', 20, 3)}</button>`).join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () =>
          b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true')),
    );
  },
});
