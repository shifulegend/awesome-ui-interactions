UI.push({
  id: 'scramble-text',
  title: 'Scramble text',
  desc: 'Letters flicker through random symbols before settling on the next word.',
  html: `<div class="scramble-text"><div class="tx" aria-live="polite">Fast</div><button class="btn g">Next word</button></div>`,
  init(r) {
    const t = q(r, '.tx'),
      W = ['Fast', 'Private', 'Local', 'Yours', 'Small'],
      G = '!<>-_\\/[]{}=+*^?#';
    let i = 0,
      raf = 0;
    const go = () => {
      cancelAnimationFrame(raf);
      const to = W[(i = (i + 1) % W.length)];
      if (RM) {
        t.textContent = to;
        return;
      }
      const from = t.textContent,
        L = Math.max(from.length, to.length),
        Q = [...Array(L)].map((_, k) => ({
          a: from[k] || '',
          b: to[k] || '',
          s: Math.floor(Math.random() * 12),
          e: 12 + Math.floor(Math.random() * 16),
        }));
      let f = 0;
      const step = () => {
        let o = '',
          done = 0;
        Q.forEach((x) => {
          if (f >= x.e) {
            done++;
            o += escH(x.b);
          } else if (f >= x.s) o += `<span>${escH(G[Math.floor(Math.random() * G.length)])}</span>`;
          else o += escH(x.a);
        });
        t.innerHTML = o;
        if (done < Q.length) {
          f++;
          raf = requestAnimationFrame(step);
        }
      };
      step();
    };
    q(r, '.btn').onclick = go;
    t.addEventListener('pointerenter', go);
  },
});
