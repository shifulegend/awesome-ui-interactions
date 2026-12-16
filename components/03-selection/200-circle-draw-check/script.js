UI.push({
  id: 'circle-draw-check',
  title: 'Circle then tick',
  desc: 'The ring redraws itself around the box in green, then the tick is drawn inside it.',
  html: `<div class="circle-draw-check">${['Read the brief', 'Book the venue', 'Send invites'].map((t) => `<label><input type="checkbox"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle class="c" cx="12" cy="12" r="10" transform="rotate(-90 12 12)"/><path class="t" d="M7 12.5l3.5 3.5L17 9" stroke="currentColor"/></svg>${t}</label>`).join('')}</div>`,
  init(r) {},
});
