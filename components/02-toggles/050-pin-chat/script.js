UI.push({
  id: 'pin-chat',
  title: 'Pin chat',
  desc: 'The pin swings upright and drops in, and a Pinned tag slides beside the title.',
  html: `<div class="pin-chat"><span class="tl">Project notes<span class="tg">Pinned</span></span><button aria-pressed="false" aria-label="Pin chat">${ic('pin', 22)}</button></div>`,
  init(r) {
    const w = q(r, '.pin-chat'),
      b = q(r, 'button');
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      w.classList.toggle('p', on);
    };
  },
});
