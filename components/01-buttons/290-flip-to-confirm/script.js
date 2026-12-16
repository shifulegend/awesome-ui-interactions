UI.push({
  id: 'flip-to-confirm',
  title: 'Flip to confirm',
  desc: 'The button tips over like a sign to show its other face.',
  html: `<button class="flip-to-confirm" aria-pressed="false"><span class="in"><span class="f">${ic('bell', 18)}Subscribe</span><span class="k">${ic('check', 18, 2.6)}Subscribed</span></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
