UI.push({
  id: 'country-code',
  title: 'Phone country code',
  desc: 'The flag and code sit inside the phone field; the list is searchable by country name or code.',
  html: `<div class="country-code"><label for="country-code-n">Mobile number</label><div class="f"><button class="cc" aria-haspopup="listbox" aria-expanded="false" aria-label="Country code"><span class="fl">🇮🇳</span><span class="co">+91</span>${ic('chD', 12, 2.5)}</button><input id="country-code-n" inputmode="tel" placeholder="98765 43210" autocomplete="off"></div><div class="pop" hidden><input aria-label="Search countries" placeholder="Search"><ul role="listbox"></ul></div></div>`,
  init(r) {
    const C = [
      ['🇮🇳', 'India', '+91'],
      ['🇺🇸', 'United States', '+1'],
      ['🇬🇧', 'United Kingdom', '+44'],
      ['🇦🇪', 'United Arab Emirates', '+971'],
      ['🇸🇬', 'Singapore', '+65'],
      ['🇦🇺', 'Australia', '+61'],
      ['🇩🇪', 'Germany', '+49'],
      ['🇯🇵', 'Japan', '+81'],
      ['🇧🇷', 'Brazil', '+55'],
      ['🇰🇪', 'Kenya', '+254'],
    ];
    const b = q(r, '.cc'),
      pop = q(r, '.pop'),
      s = q(pop, 'input'),
      ul = q(r, 'ul'),
      num = q(r, '#country-code-n');
    let L = C,
      a = 0;
    const draw = () => {
      ul.innerHTML =
        L.map(
          (c, k) =>
            `<li role="option" data-k="${k}" class="${k == a ? 'a' : ''}">${c[0]} ${c[1]}<span>${c[2]}</span></li>`,
        ).join('') || '<li>No match</li>';
    };
    const open = (o) => {
      pop.hidden = !o;
      b.setAttribute('aria-expanded', o);
      if (o) {
        s.value = '';
        L = C;
        a = 0;
        draw();
        s.focus();
      }
    };
    const pick = (k) => {
      const c = L[k];
      if (!c) return;
      q(b, '.fl').textContent = c[0];
      q(b, '.co').textContent = c[2];
      open(false);
      num.focus();
    };
    b.onclick = () => open(pop.hidden);
    s.oninput = () => {
      const v = s.value.toLowerCase().replace('+', '');
      L = C.filter((c) => c[1].toLowerCase().includes(v) || c[2].includes(v));
      a = 0;
      draw();
    };
    s.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1);
        draw();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    ul.onclick = (e) => {
      const li = e.target.closest('li[data-k]');
      if (li) pick(+li.dataset.k);
    };
    outside(r, () => {
      if (!pop.hidden) open(false);
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
