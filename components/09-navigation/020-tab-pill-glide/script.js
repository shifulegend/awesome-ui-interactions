UI.push({
  id: 'tab-pill-glide',
  title: 'Tab pill glide',
  desc: 'The pill stretches its front edge to the new tab, then the back edge catches up.',
  html: `<div class="tab-pill-glide" role="tablist" aria-label="Period"><span class="pl"></span>${['Day', 'Week', 'Month', 'Year'].map((t, i) => `<button role="tab" aria-selected="${i == 1}" tabindex="${i == 1 ? 0 : -1}">${t}</button>`).join('')}</div>`,
  init(r) {
    const w = q(r, '.tab-pill-glide'),
      pl = q(r, '.pl'),
      bs = qa(r, 'button');
    let cur = 1;
    const place = (i, anim) => {
      const b = bs[i],
        L = b.offsetLeft,
        R = w.clientWidth - L - b.offsetWidth;
      if (anim) {
        pl.classList.toggle('r', i > cur);
        pl.classList.toggle('lf', i < cur);
      } else pl.className = 'pl';
      pl.style.left = L + 'px';
      pl.style.right = R + 'px';
      bs.forEach((x, k) => {
        x.setAttribute('aria-selected', k == i);
        x.tabIndex = k == i ? 0 : -1;
      });
      cur = i;
    };
    bs.forEach((b, i) => (b.onclick = () => i != cur && place(i, 1)));
    w.addEventListener('keydown', (e) => {
      const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (cur + d + 4) % 4;
      place(n, 1);
      bs[n].focus();
    });
    const ro4 = new ResizeObserver(() => place(cur, 0));
    ro4.observe(w);
    place(cur, 0);
  },
});
