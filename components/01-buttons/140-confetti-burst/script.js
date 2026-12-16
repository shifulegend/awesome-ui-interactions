UI.push({
  id: 'confetti-burst',
  title: 'Confetti burst',
  desc: 'A small burst of paper flies out of the button and falls away.',
  html: `<button class="confetti-burst">Celebrate</button>`,
  init(r) {
    const b = q(r, '.confetti-burst'),
      C = ['#e6261f', '#0a5cff', '#ffb400', '#00a05a', '#ff5ca8'];
    b.onclick = () => {
      if (RM) return;
      for (let k = 0; k < 26; k++) {
        const p = document.createElement('i');
        p.className = 'confetti-burst-p';
        p.style.background = C[k % 5];
        b.append(p);
        const a = Math.random() * Math.PI * 2,
          v = 60 + Math.random() * 80,
          x = Math.cos(a) * v,
          y = Math.sin(a) * v - 40;
        if (!p.animate) {
          p.remove();
          continue;
        }
        const an = p.animate(
          [
            { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
            {
              transform: `translate(${x}px,${y}px) rotate(${Math.random() * 540}deg)`,
              opacity: 1,
              offset: 0.55,
            },
            {
              transform: `translate(${x * 1.2}px,${y + 90}px) rotate(${Math.random() * 720}deg)`,
              opacity: 0,
            },
          ],
          { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)' },
        );
        an.onfinish = () => p.remove();
      }
    };
  },
});
