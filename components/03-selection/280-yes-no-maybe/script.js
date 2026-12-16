UI.push({
  id: 'yes-no-maybe',
  title: 'Yes, no, maybe',
  desc: 'A single box that cycles through yes, no, maybe and empty with each tap.',
  html: `<div class="yes-no-maybe">${['Fri dinner', 'Sat hike', 'Sun brunch'].map((t) => `<div class="row"><span>${t}</span><button aria-label="${t}: no answer" data-s=""></button></div>`).join('')}<p>Tap a box to cycle through yes, no and maybe</p></div>`,
  init(r) {
    const S = ['', 'y', 'n', 'm'],
      G = { '': '', y: '✓', n: '✕', m: '?' },
      L = { '': 'no answer', y: 'yes', n: 'no', m: 'maybe' };
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          const s = S[(S.indexOf(b.dataset.s) + 1) % 4];
          b.dataset.s = s;
          b.textContent = G[s];
          b.setAttribute('aria-label', b.previousElementSibling.textContent + ': ' + L[s]);
        }),
    );
  },
});
