UI.push({
  id: 'swipe-row',
  title: 'Swipe row',
  desc: 'A message row through a whole swipe: hover hint, drag, armed past the line, snap back, archive or delete, and back again with undo. Swipe right to archive, left to delete, or use its two buttons; then pick a state above to try each look.',
  states: ['hover', 'drag', 'armed', 'snap', 'archive', 'delete', 'restore'],
  looks: {
    hover: ['tint', 'peek', 'hint'],
    drag: ['follow', 'lift', 'resist'],
    armed: ['grow', 'fill', 'label'],
    snap: ['spring', 'ease', 'bounce'],
    archive: ['slide', 'fold', 'fade'],
    delete: ['slide', 'wipe', 'fade'],
    restore: ['drop', 'slide', 'fade'],
  },
  html: `<div class="swipe-row"><div class="k" data-side="archive"><div class="bg ar">${ic('download', 20)}<span>Archive</span></div><div class="bg dl"><span>Delete</span>${ic('bin', 20)}</div><div class="fg"><i class="av">M</i><p><b>Maya</b><span>Saturday works, see you at the market at 10</span></p><span class="ac"><button class="ba" type="button" aria-label="Archive message from Maya">${ic('download', 16)}</button><button class="bd" type="button" aria-label="Delete message from Maya">${ic('bin', 16)}</button></span><span class="ch" aria-hidden="true">${ic('grip', 14)}</span></div></div><p class="ud"><span class="ut">Archived</span><button class="un" type="button">Undo</button></p><span class="sr" role="status"></span></div>`,
  init(r) {
    const w = q(r, '.swipe-row'),
      k = q(r, '.k'),
      fg = q(r, '.fg'),
      ut = q(r, '.ut'),
      un = q(r, '.un'),
      sr = q(r, '.sr');
    lookDefaults(k, this.looks);
    const ARM = 0.35,
      RESIST = 0.35,
      SNAP = 420,
      OUT = 300,
      GONE = 3500,
      RESTORE = 420,
      // What each forced state shows, as a share of the row's width
      DEMO = { drag: '22%', armed: '42%', archive: '42%', delete: '-42%' };
    let real = 0,
      tm;
    const say = (t) => (sr.textContent = t);
    const dx = (v) => k.style.setProperty('--dx', typeof v == 'number' ? v + 'px' : v);
    const side = (s) => (k.dataset.side = s);
    const L0 = life(k, {
      settle: { snap: SNAP, restore: RESTORE },
      onState: (s) => {
        if (real) return;
        clearTimeout(tm);
        w.removeAttribute('data-gone');
        side(s == 'delete' ? 'delete' : 'archive');
        if (s == 'snap') {
          // Start from a drag so the snap has somewhere to come back from
          k.classList.add('nt');
          dx(DEMO.drag);
          requestAnimationFrame(() =>
            requestAnimationFrame(() => (k.classList.remove('nt'), dx(0))),
          );
        } else dx(DEMO[s] || 0);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const commit = (s) => {
      side(s);
      L.set(s);
      say(s == 'archive' ? 'Message archived' : 'Message deleted');
      ut.textContent = s == 'archive' ? 'Archived' : 'Deleted';
      clearTimeout(tm);
      tm = later(RM ? 0 : OUT, () => {
        w.dataset.gone = '';
        un.focus({ preventScroll: true });
        tm = later(GONE, back);
      });
    };
    const back = () => {
      clearTimeout(tm);
      w.removeAttribute('data-gone');
      dx(0);
      L.set('restore');
      say('Message restored');
      q(fg, '.ba').focus({ preventScroll: true });
    };
    un.addEventListener('click', back);
    q(fg, '.ba').addEventListener('click', () => commit('archive'));
    q(fg, '.bd').addEventListener('click', () => commit('delete'));
    let x0, wd, moved;
    drag(fg, {
      down: (e) => {
        if (e.target.closest('button') || /archive|delete/.test(k.dataset.state)) return false;
        x0 = e.clientX;
        wd = fg.offsetWidth || 1;
        moved = 0;
        L.set('drag');
      },
      move: (e) => {
        let d = e.clientX - x0;
        const th = wd * ARM,
          a = Math.abs(d);
        moved = Math.max(moved, a);
        if (k.dataset.drag == 'resist' && a > th) d = Math.sign(d) * (th + (a - th) * RESIST);
        dx(d);
        if (d) side(d > 0 ? 'archive' : 'delete');
        const armed = a > th;
        if (armed != (k.dataset.state == 'armed')) L.set(armed ? 'armed' : 'drag');
      },
      up: () => {
        if (k.dataset.state == 'armed') return commit(k.dataset.side);
        dx(0);
        L.set(moved > 4 ? 'snap' : null);
      },
    });
    // Arrow keys on a focused row do the same as a swipe
    k.addEventListener('keydown', (e) => {
      if (e.target.closest('.ac') && (e.key == 'ArrowRight' || e.key == 'ArrowLeft'))
        (e.preventDefault(), commit(e.key == 'ArrowRight' ? 'archive' : 'delete'));
    });
  },
});
