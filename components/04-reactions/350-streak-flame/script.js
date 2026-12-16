UI.push({
  id: 'streak-flame',
  title: 'Streak flame',
  desc: 'Each day you check in, the flame grows and gets brighter; missing a day puts it back to a spark.',
  html: `<div class="streak-flame" style="--n:0"><span class="f" aria-hidden="true">🔥</span><div aria-hidden="true">${'MTWTFSS'
    .split('')
    .map((d) => `<i>${d}</i>`)
    .join(
      '',
    )}</div><b aria-live="polite">No streak yet</b><span class="row"><button class="btn">Check in</button><button class="btn g">Skip a day</button></span></div>`,
  init(r) {
    const w = q(r, '.streak-flame'),
      f = q(w, '.f'),
      ds = qa(w, 'i'),
      b = q(w, 'b'),
      [go, skip] = qa(w, 'button');
    let n = 0;
    const up = () => {
      w.style.setProperty('--n', Math.min(n, 7));
      ds.forEach((d, i) => d.classList.toggle('on', (i < n % 8 && i < 7) || n >= 7));
      b.textContent = n ? `${n}-day streak` : 'No streak yet';
    };
    go.onclick = () => {
      n++;
      f.classList.remove('lit');
      void f.offsetWidth;
      f.classList.add('lit');
      up();
    };
    skip.onclick = () => {
      n = 0;
      up();
    };
  },
});
