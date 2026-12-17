UI.push({
  id: 'text-style-menu',
  title: 'Text style dropdown',
  desc: 'Each style is shown at its real size and weight in the list, and the sample paragraph takes it on as you move through.',
  html: `<div class="text-style-menu"><button aria-haspopup="listbox" aria-expanded="false"><span>Body</span>${ic('chD', 12, 2.5)}</button><div role="listbox" tabindex="-1" hidden aria-label="Text style"></div><p>Small details make an interface feel considered.</p></div>`,
  init(r) {
    const S = [
        ['Title', '26px', '800'],
        ['Heading', '20px', '700'],
        ['Subheading', '16px', '700'],
        ['Body', '14px', '400'],
        ['Caption', '12px', '500'],
      ],
      b = q(r, '.text-style-menu>button'),
      lb = q(r, '[role=listbox]'),
      p = q(r, 'p');
    let cur = 3,
      a = 3;
    const apply = (k) => {
      p.style.fontSize = S[k][1];
      p.style.fontWeight = S[k][2];
    };
    const draw = () => {
      lb.innerHTML = S.map(
        ([n, s, w], k) =>
          `<div role="option" id="text-style-menu-${k}" data-k="${k}" aria-selected="${k == cur}" class="${k == a ? 'a' : ''}" style="font-size:${s};font-weight:${w}">${n}</div>`,
      ).join('');
      lb.setAttribute('aria-activedescendant', 'text-style-menu-' + a);
    };
    const open = (x) => {
      lb.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        a = cur;
        draw();
        lb.focus();
      } else apply(cur);
    };
    const pick = (k) => {
      cur = k;
      q(b, 'span').textContent = S[k][0];
      open(false);
      b.focus();
    };
    b.onclick = () => open(lb.hidden);
    lb.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, 4);
        draw();
        apply(a);
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    lb.onpointerover = (e) => {
      const o = e.target.closest('[role=option][data-k]');
      if (o && +o.dataset.k != a) {
        a = +o.dataset.k;
        draw();
        apply(a);
      }
    };
    lb.onclick = (e) => {
      const o = e.target.closest('[role=option][data-k]');
      if (o) pick(+o.dataset.k);
    };
    outside(r, () => {
      if (!lb.hidden) open(false);
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
