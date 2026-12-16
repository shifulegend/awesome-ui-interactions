UI.push({
  id: 'liquid-fill-switch',
  title: 'Liquid fill switch',
  desc: 'Switching on floods the track from below with a slowly turning wave of colour.',
  html: `<button class="liquid-fill-switch" role="switch" aria-checked="false" aria-label="Sync"><span class="w"></span><span class="k"></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
