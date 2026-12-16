UI.push({
  id: 'origin-aware-menu',
  title: 'Origin-aware menu',
  desc: 'The menu grows out of the corner nearest its button, with a gliding hover row.',
  html: `<div class="origin-aware-menu"><button class="tr" aria-haspopup="menu" aria-expanded="false" aria-label="More actions">•••</button><div class="mn" role="menu"><span class="hl"></span>${['Rename', 'Duplicate', 'Share link', 'Move to…', 'Delete'].map((t) => `<button role="menuitem" tabindex="-1"${t == 'Delete' ? ' class="dl"' : ''}>${t}</button>`).join('')}</div><span class="st">Open the menu at top right</span></div>`,
  init(r) {
    const w = q(r, '.origin-aware-menu'),
      tr = q(r, '.tr'),
      mn = q(r, '.mn'),
      hl = q(r, '.hl'),
      its = qa(mn, 'button'),
      st = q(r, '.st');
    let hi = -1;
    const mark = (i) => {
      hi = i;
      if (i < 0) {
        hl.style.opacity = 0;
        return;
      }
      hl.style.opacity = 1;
      hl.style.transform = `translateY(${its[i].offsetTop - 6}px)`;
    };
    const open = (v) => {
      w.classList.toggle('op', v);
      tr.setAttribute('aria-expanded', v);
      if (v) {
        mark(0);
        its[0].focus();
      } else mark(-1);
    };
    tr.onclick = () => open(!w.classList.contains('op'));
    its.forEach((b, i) => {
      b.onpointerenter = () => mark(i);
      b.onclick = () => {
        st.textContent = `${b.textContent.replace('…', '')} chosen`;
        open(false);
        tr.focus();
      };
    });
    mn.addEventListener('pointerleave', () => mark(-1));
    mn.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        const n = (Math.max(hi, 0) + (e.key == 'ArrowDown' ? 1 : -1) + its.length) % its.length;
        mark(n);
        its[n].focus();
      }
      if (e.key == 'Escape') {
        open(false);
        tr.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (w.classList.contains('op') && !mn.contains(e.target) && e.target != tr) open(false);
    });
  },
});
