UI.push({
  id: 'card-deck',
  title: 'Card deck',
  desc: 'Fling the top card left or right and the next one rises to take its place.',
  html: `<div class="card-deck-w"><div class="card-deck" aria-live="polite"></div><div class="row"><button class="ib no" aria-label="Skip">${ic('x', 20, 2.4)}</button><button class="ib ys" aria-label="Keep">${ic('check', 20, 2.6)}</button></div></div>`,
  init(r) {
    const dk = q(r, '.card-deck'),
      C = [
        ['Morning brief', '#0a5cff'],
        ['Code review', '#e6261f'],
        ['Trip planner', '#00a05a'],
        ['Study buddy', '#c2410c'],
        ['Recipe helper', '#1e1c21'],
      ];
    let k = 0;
    const mk = () => {
      const [t, c] = C[k++ % 5],
        d = document.createElement('div');
      d.className = 'cd';
      d.style.background = c;
      d.innerHTML = '<small>Prompt pack</small>';
      d.insertAdjacentText('beforeend', t);
      dk.prepend(d);
      return d;
    };
    const lay = () => {
      const L = [...dk.children].reverse();
      L.forEach((d, i) => {
        d.classList.toggle('top', i == 0);
        d.style.translate = `0 ${i * 10}px`;
        d.style.scale = 1 - i * 0.06;
        d.style.rotate = '0deg';
        d.style.zIndex = 9 - i;
        d.style.opacity = i > 2 ? 0 : 1;
      });
    };
    for (let i = 0; i < 3; i++) mk();
    lay();
    const fling = (dir) => {
      const t = dk.lastElementChild;
      if (!t) return;
      t.classList.remove('dr');
      t.style.translate = `${dir * 260}px -20px`;
      t.style.rotate = dir * 25 + 'deg';
      t.style.opacity = 0;
      mk();
      later(RM ? 0 : 350, () => {
        t.remove();
        lay();
      });
      const L = [...dk.children].reverse().filter((x) => x != t);
      L.forEach((d, i) => {
        d.style.translate = `0 ${i * 10}px`;
        d.style.scale = 1 - i * 0.06;
        d.style.zIndex = 9 - i;
        d.style.opacity = i > 2 ? 0 : 1;
      });
    };
    let x0 = 0,
      dx = 0;
    drag(dk, {
      down: (e) => {
        x0 = e.clientX;
        dx = 0;
        dk.lastElementChild.classList.add('dr');
      },
      move: (e) => {
        dx = e.clientX - x0;
        const t = dk.lastElementChild;
        t.style.translate = `${dx}px 0`;
        t.style.rotate = dx / 12 + 'deg';
      },
      up: () => {
        const t = dk.lastElementChild;
        t.classList.remove('dr');
        if (Math.abs(dx) > 70) fling(Math.sign(dx));
        else {
          t.style.translate = '0 0';
          t.style.rotate = '0deg';
        }
      },
    });
    q(r, '.no').onclick = () => fling(-1);
    q(r, '.ys').onclick = () => fling(1);
  },
});
