UI.push({
  id: 'flight-mode',
  title: 'Flight mode',
  desc: 'The knob carries a little plane across the track, which turns to face the way it flies.',
  html: `<button class="flight-mode" role="switch" aria-checked="false" aria-label="Flight mode"><i style="top:14px"></i><i style="top:28px;animation-delay:.05s"></i><span class="k"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
