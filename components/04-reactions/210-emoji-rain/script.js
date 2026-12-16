UI.push({
  id: 'emoji-rain',
  title: 'Emoji rain',
  desc: 'Pick an emoji and a short shower of it falls down the panel, each one at its own speed.',
  html: `<div class="emoji-rain"><div role="group" aria-label="Celebrate">${['🎉', '🍕', '🌸', '⭐'].map((e) => `<button aria-label="Rain ${e}">${e}</button>`).join('')}</div></div>`,
  init(r) {
    const w = q(r, '.emoji-rain');
    qa(w, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          if (RM) return;
          for (let k = 0; k < 14; k++) {
            const i = document.createElement('i');
            i.textContent = b.textContent;
            i.style.left = Math.random() * 220 + 'px';
            w.append(i);
            if (!i.animate) {
              i.remove();
              continue;
            }
            i.animate(
              [
                { transform: 'translateY(0) rotate(0)' },
                { transform: `translateY(250px) rotate(${(Math.random() - 0.5) * 180}deg)` },
              ],
              {
                duration: 900 + Math.random() * 900,
                delay: Math.random() * 400,
                easing: 'ease-in',
                fill: 'forwards',
              },
            ).onfinish = () => i.remove();
          }
        }),
    );
  },
});
