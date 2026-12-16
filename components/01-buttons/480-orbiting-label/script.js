UI.push({
  id: 'orbiting-label',
  title: 'Orbiting label',
  desc: 'Words circle a round button slowly, and speed up when you point at it.',
  html: `<button class="orbiting-label" aria-label="Scroll down"><svg class="t" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="orbiting-label-p" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#orbiting-label-p">SCROLL DOWN • SCROLL DOWN • </textPath></text></svg><span class="c">${ic('arD', 22, 2.4)}</span></button>`,
});
