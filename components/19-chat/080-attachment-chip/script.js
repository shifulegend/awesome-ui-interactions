UI.push({
  id: 'attachment-chip',
  title: 'Attachment chip',
  desc: 'Each file becomes a chip with an upload ring that turns into its size.',
  html: `<div class="attachment-chip"><div class="cs" aria-live="polite"></div><button class="btn g">${ic('clip', 18)}Attach a file</button></div>`,
  init(r) {
    const cs = q(r, '.cs'),
      F = [
        ['Q3-report.pdf', '1.2 MB'],
        ['notes.md', '14 KB'],
        ['budget.csv', '86 KB'],
        ['slides.pdf', '3.4 MB'],
      ];
    let k = 0;
    q(r, '.btn').onclick = () => {
      if (cs.children.length >= 3) cs.firstElementChild.remove();
      const f = F[k++ % 4],
        c = document.createElement('div');
      c.className = 'ch';
      c.innerHTML = `<span class="fi">${ic('file', 16)}<svg class="r" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" style="stroke-dashoffset:94.2"/></svg></span><span><b></b><small>Uploading 0%</small></span><button aria-label="Remove">${ic('x', 14, 2.6)}</button>`;
      q(c, 'b').textContent = f[0];
      cs.append(c);
      const ci = q(c, 'circle'),
        sm = q(c, 'small');
      let p = 0;
      const t = setInterval(() => {
        p = Math.min(100, p + 8 + Math.random() * 14);
        ci.style.strokeDashoffset = 94.2 * (1 - p / 100);
        sm.textContent = `Uploading ${Math.round(p)}%`;
        if (p >= 100) {
          clearInterval(t);
          sm.textContent = f[1];
          q(c, 'svg.r').style.display = 'none';
        }
      }, 120);
      q(c, 'button').onclick = () => {
        clearInterval(t);
        c.classList.add('out');
        later(RM ? 0 : 200, () => c.remove());
      };
    };
  },
});
