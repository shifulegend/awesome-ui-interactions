UI.push({
  id: 'gooey-switch',
  title: 'Gooey switch',
  desc: 'The knob stretches like a drop of liquid as it slides, then pulls itself back into a ball.',
  html: `<button class="gooey-switch" role="switch" aria-checked="false" aria-label="Notifications"><span class="tr"></span><span class="g"><i></i><i></i></span><svg aria-hidden="true"><filter id="gooey-switch-f"><feGaussianBlur in="SourceGraphic" stdDeviation="5"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9"/></filter></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
