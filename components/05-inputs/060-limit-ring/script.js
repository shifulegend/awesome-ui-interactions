UI.push({
  id: 'limit-ring',
  title: 'Limit ring',
  desc: 'A ring fills as you type, then turns amber and red near the limit.',
  html: `<div class="limit-ring"><textarea aria-label="Short bio" placeholder="Write a short bio"></textarea><span class="rg"><span class="n"></span><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle class="bg" cx="11" cy="11" r="9" fill="none" stroke-width="2.5"/><circle class="fg" cx="11" cy="11" r="9" fill="none" stroke-width="2.5" stroke-dasharray="56.55" stroke-dashoffset="56.55" stroke-linecap="round"/></svg></span></div>`,
  init(r) {
    const w = q(r, '.limit-ring'),
      t = q(r, 'textarea'),
      fg = q(r, '.fg'),
      n = q(r, '.n'),
      M = 60;
    t.addEventListener('input', () => {
      const L = t.value.length,
        p = Math.min(L / M, 1);
      fg.style.strokeDashoffset = 56.55 * (1 - p);
      n.textContent = M - L;
      w.classList.toggle('w', L >= M - 15);
      w.classList.toggle('o', L > M);
    });
  },
});
