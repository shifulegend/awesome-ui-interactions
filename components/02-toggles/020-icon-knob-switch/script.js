UI.push({
  id: 'icon-knob-switch',
  title: 'Icon knob switch',
  desc: 'A cross on the knob spins away and a tick spins in as it slides.',
  html: `<button class="icon-knob-switch" role="switch" aria-checked="false" aria-label="Notifications"><span class="k">${ic('x', 16, 2.6).replace('<svg', '<svg class="o"')}${ic('check', 16, 2.8).replace('<svg', '<svg class="c"')}</span></button>`,
  init(r) {
    const b = q(r, '.icon-knob-switch');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
