UI.push({
  id: 'thumbs-feedback',
  title: 'Thumbs feedback',
  desc: 'Pick up or down: the icon gives a little nod and the other one steps back.',
  html: `<div class="thumbs-feedback-box"><div class="thumbs-feedback"><div class="bs"><button class="up" aria-pressed="false" aria-label="Good answer">${ic('thumb', 22)}</button><button class="dn" aria-pressed="false" aria-label="Bad answer">${ic('thumb', 22)}</button></div><p aria-live="polite">&nbsp;</p></div></div>`,
  init(r) {
    const w = q(r, '.thumbs-feedback'),
      bs = qa(r, 'button'),
      p = q(r, 'p');
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          const on = b.getAttribute('aria-pressed') != 'true';
          bs.forEach((x) => x.setAttribute('aria-pressed', false));
          b.setAttribute('aria-pressed', on);
          w.classList.toggle('ch', on);
          p.textContent = on ? (i ? 'Thanks, we will do better' : 'Thanks for the feedback') : ' ';
        }),
    );
  },
});
