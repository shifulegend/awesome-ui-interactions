UI.push({
  id: 'reaction-picker',
  title: 'Reaction picker',
  desc: 'Hover or tap React and the choices pop up in a row, growing under the pointer.',
  html: `<div class="reaction-picker"><div class="pk" role="menu" aria-label="Reactions">${['👍', '❤️', '😂', '🎉', '🤔'].map((e) => `<button role="menuitem" aria-label="React ${e}">${e}</button>`).join('')}</div><div class="bb">Shipped the new compaction setting today.</div><div class="rx"></div><button class="ad" aria-expanded="false">+ React</button></div>`,
  init(r) {
    const w = q(r, '.reaction-picker'),
      ad = q(r, '.ad'),
      rx = q(r, '.rx');
    let tm;
    const op = (v) => {
      w.classList.toggle('op', v);
      ad.setAttribute('aria-expanded', v);
    };
    ad.onclick = () => {
      op(!w.classList.contains('op'));
      if (w.classList.contains('op')) q(r, '.pk button').focus();
    };
    w.addEventListener('pointerenter', (e) => {
      if (e.pointerType == 'mouse') {
        clearTimeout(tm);
        tm = later(250, () => op(true));
      }
    });
    w.addEventListener('pointerleave', () => {
      clearTimeout(tm);
      tm = later(300, () => op(false));
    });
    qa(r, '.pk button').forEach(
      (b) =>
        (b.onclick = () => {
          const s = document.createElement('span');
          s.textContent = b.textContent + ' 1';
          rx.append(s);
          while (rx.children.length > 4) rx.firstChild.remove();
          op(false);
        }),
    );
    w.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        op(false);
        ad.focus();
      }
      if (w.classList.contains('op') && /Arrow(Left|Right)/.test(e.key)) {
        const bs = qa(r, '.pk button'),
          i = bs.indexOf(document.activeElement);
        bs[(i + (e.key == 'ArrowRight' ? 1 : -1) + 5) % 5].focus();
      }
    });
  },
});
