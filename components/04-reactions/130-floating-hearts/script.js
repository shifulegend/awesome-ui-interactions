UI.push({
  id: 'floating-hearts',
  title: 'Floating hearts',
  desc: 'Each tap during a live stream sends a heart drifting up the screen on its own wavy path.',
  html: `<div class="floating-hearts"><span>LIVE</span><button aria-label="Send a heart">${'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z"/></svg>'}</button></div>`,
  init(r) {
    const w = q(r, '.floating-hearts'),
      E = ['❤️', '💖', '💜', '💙', '🧡'];
    q(w, 'button').onclick = () => {
      const i = document.createElement('i');
      i.textContent = E[Math.floor(Math.random() * 5)];
      w.append(i);
      const x = (Math.random() - 0.5) * 60;
      if (!i.animate || RM) {
        later(600, () => i.remove());
        return;
      }
      i.animate(
        [
          { transform: 'translate(0,0) scale(.4)', opacity: 0 },
          { transform: `translate(${x / 2}px,-50px) scale(1)`, opacity: 1, offset: 0.2 },
          { transform: `translate(${-x / 2}px,-110px)`, offset: 0.6 },
          { transform: `translate(${x}px,-160px) scale(.9)`, opacity: 0 },
        ],
        { duration: 1800, easing: 'ease-out' },
      ).onfinish = () => i.remove();
    };
  },
});
