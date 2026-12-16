UI.push({
  id: 'soft-switch',
  title: 'Soft switch',
  desc: 'A pressed-in track and a raised knob, with a small light that glows when on.',
  html: `<button class="soft-switch" role="switch" aria-checked="false" aria-label="Night light"><span class="k"><i></i></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
