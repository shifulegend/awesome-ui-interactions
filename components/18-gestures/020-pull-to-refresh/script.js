UI.push({
  id: 'pull-to-refresh',
  title: 'Pull to refresh',
  desc: 'Pull the list down against growing resistance and let go to reload.',
  html: `<div class="pull-to-refresh" tabindex="0" aria-label="Pull down to refresh, or press R"><div class="sp"></div><div class="ls" aria-live="polite"></div></div>`,
  init(r) {
    const w = q(r, '.pull-to-refresh'),
      ls = q(r, '.ls'),
      sp = q(r, '.sp'),
      N = ['Ada', 'Grace', 'Linus', 'Margaret', 'Alan', 'Barbara', 'Ken', 'Radia'],
      C = ['#0a5cff', '#e6261f', '#00a05a', '#ffb400', '#c2410c'];
    let y0 = 0,
      dy = 0,
      busy = 0,
      n = 0;
    const row = (nw) => {
      n++;
      return `<div class="rw${nw ? ' nw' : ''}"><i style="background:${C[n % 5]}"></i>${N[n % N.length]} sent a message</div>`;
    };
    ls.innerHTML = row() + row() + row();
    const set = (d) => {
      dy = d;
      ls.style.translate = `0 ${d}px`;
      sp.style.opacity = Math.min(d / 60, 1);
      sp.style.rotate = d * 4 + 'deg';
    };
    const go = () => {
      busy = 1;
      w.classList.add('ld');
      ls.classList.add('back');
      set(54);
      later(1100, () => {
        w.classList.remove('ld');
        ls.insertAdjacentHTML('afterbegin', row(1));
        if (ls.children.length > 4) ls.lastElementChild.remove();
        set(0);
        sp.style.opacity = 0;
        later(400, () => {
          ls.classList.remove('back');
          busy = 0;
        });
      });
    };
    drag(w, {
      down: (e) => {
        if (busy) return false;
        y0 = e.clientY;
        ls.classList.remove('back');
      },
      move: (e) => {
        const d = Math.max(0, e.clientY - y0);
        set(70 * (1 - Math.exp(-d / 90)));
      },
      up: () => {
        if (dy > 48) go();
        else {
          ls.classList.add('back');
          set(0);
          sp.style.opacity = 0;
        }
      },
    });
    w.addEventListener('keydown', (e) => {
      if ((e.key == 'r' || e.key == 'R') && !busy) go();
    });
  },
});
