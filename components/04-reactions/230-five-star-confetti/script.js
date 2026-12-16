UI.push({
  id: 'five-star-confetti',
  title: 'Five-star confetti',
  desc: 'Any rating fills the stars, and a full five bursts a little confetti over them.',
  html: `<div class="five-star-confetti"><div role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map((n) => `<button role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}">${ic('star', 30, 2)}</button>`).join('')}</div><small aria-live="polite"></small></div>`,
  init(r) {
    const w = q(r, '.five-star-confetti'),
      bs = qa(w, 'button'),
      s = q(w, 'small'),
      C = ['#e6261f', '#0a5cff', '#ffb400', '#00a05a', '#8a5cf6'];
    bs.forEach(
      (b, k) =>
        (b.onclick = () => {
          bs.forEach((x, j) => {
            x.classList.toggle('on', j <= k);
            x.setAttribute('aria-checked', j == k);
            q(x, 'svg').style.fill = j <= k ? 'currentColor' : 'none';
          });
          s.textContent = k == 4 ? 'Thank you!' : `You rated ${k + 1} of 5`;
          if (k < 4 || RM) return;
          for (let i = 0; i < 24; i++) {
            const p = document.createElement('i');
            p.style.background = C[i % 5];
            w.append(p);
            if (!p.animate) {
              p.remove();
              continue;
            }
            const a = Math.random() * Math.PI - Math.PI,
              d = 60 + Math.random() * 60;
            p.animate(
              [
                { transform: 'translate(0,0) rotate(0)', opacity: 1 },
                {
                  transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 80}px) rotate(${Math.random() * 720}deg)`,
                  opacity: 0,
                },
              ],
              { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.6,.4,1)' },
            ).onfinish = () => p.remove();
          }
        }),
    );
  },
});
