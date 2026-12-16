UI.push({
  id: 'mood-knob',
  title: 'Mood knob',
  desc: 'The knob has a face that frowns when off and smiles once you switch it on.',
  html: `<button class="mood-knob" role="switch" aria-checked="false" aria-label="Happy mode"><span class="k"><svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M14 15v2M26 15v2"/><path class="m" d="M14 27 Q20 21 26 27"/></svg></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
