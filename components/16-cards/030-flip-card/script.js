UI.push({
  id: 'flip-card',
  title: 'Flip card',
  desc: 'Click and the card turns over in 3D to show its back.',
  html: `<button class="flip-card" aria-pressed="false" aria-label="Flip card"><span class="in"><span class="f"><b>Tip of the day</b>Tap to flip</span><span class="b"><b>Pin your best prompts</b>Pinned chats stay at the top of the list across sessions.</span></span></button>`,
  init(r) {
    const b = q(r, '.flip-card');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
