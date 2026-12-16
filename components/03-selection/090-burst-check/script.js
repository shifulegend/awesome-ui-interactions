UI.push({
  id: 'burst-check',
  title: 'Burst check',
  desc: 'Completing the task fires a small ring of coloured sparks out of the checkbox.',
  html: `<div class="burst-check"><button role="checkbox" aria-checked="false" aria-label="Ship the release"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button><span>Ship the release</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      C = ['#e6261f', '#0a5cff', '#ffb400', '#00a05a'];
    b.onclick = () => {
      const on = b.getAttribute('aria-checked') != 'true';
      b.setAttribute('aria-checked', on);
      if (!on || RM) return;
      for (let k = 0; k < 10; k++) {
        const i = document.createElement('i'),
          a = (k / 10) * Math.PI * 2;
        i.style.background = C[k % 4];
        b.append(i);
        i.animate(
          [
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            {
              transform: `translate(${Math.cos(a) * 30}px,${Math.sin(a) * 30}px) scale(0)`,
              opacity: 0,
            },
          ],
          { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' },
        );
        later(560, () => i.remove());
      }
    };
  },
});
