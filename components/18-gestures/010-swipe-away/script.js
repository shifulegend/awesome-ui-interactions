UI.push({
  id: 'swipe-away',
  title: 'Swipe away',
  desc: 'Drag a row left past the red to delete it; a short drag springs back.',
  html: `<div class="swipe-away">${[
    ['Ada', '#0a5cff'],
    ['Linus', '#00a05a'],
    ['Grace', '#ffb400'],
  ]
    .map(
      ([n, c]) =>
        `<div class="it"><div class="bk">${ic('bin', 18)}Delete</div><div class="fr"><i style="background:${c}"></i>${n}: see you at 3<button aria-label="Delete message from ${n}">${ic('x', 16)}</button></div></div>`,
    )
    .join('')}</div><p class="hint">Swipe a row to the left</p>`,
  init(r) {
    qa(r, '.it').forEach((it) => {
      const f = q(it, '.fr');
      let x0 = 0,
        dx = 0;
      const kill = () => {
        f.classList.add('bk2');
        f.style.translate = '-110% 0';
        later(250, () => {
          it.classList.add('gone');
          later(260, () => it.remove());
        });
      };
      drag(f, {
        down: (e) => {
          if (e.target.closest('button')) return false;
          x0 = e.clientX;
          f.classList.remove('bk2');
        },
        move: (e) => {
          dx = Math.min(0, e.clientX - x0);
          f.style.translate = `${dx}px 0`;
        },
        up: () => {
          if (dx < -f.offsetWidth * 0.4) kill();
          else {
            f.classList.add('bk2');
            f.style.translate = '0 0';
          }
          dx = 0;
        },
      });
      q(f, 'button').onclick = kill;
    });
  },
});
