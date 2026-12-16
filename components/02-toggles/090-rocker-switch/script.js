UI.push({
  id: 'rocker-switch',
  title: 'Rocker switch',
  desc: 'A chunky wall-style switch that rocks between its top and bottom halves.',
  html: `<button class="rocker-switch" role="switch" aria-checked="false" aria-label="Heater"><span><b aria-hidden="true">I</b><b aria-hidden="true">O</b></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
