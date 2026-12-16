UI.push({
  id: 'worded-switch',
  title: 'Worded switch',
  desc: 'The track spells out ON or OFF on the side the knob leaves empty.',
  html: `<div class="row"><span>Auto-save</span><button class="worded-switch" role="switch" aria-checked="false" aria-label="Auto-save"><span class="on" aria-hidden="true">ON</span><span class="of" aria-hidden="true">OFF</span><span class="k"></span></button></div>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
