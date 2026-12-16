UI.push({
  id: 'toggle-squash',
  title: 'Toggle squash',
  desc: 'The knob stretches into an oval mid-slide while the track fades to green.',
  html: `<div class="toggle-squash-w"><button class="toggle-squash" role="switch" aria-checked="false" aria-label="Toggle squash"><span class="k"></span></button></div>`,
  init(r) {
    const b = q(r, '.toggle-squash');
    b.onclick = () => {
      b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
      replay(b, 'go');
    };
  },
});
