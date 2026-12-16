UI.push({
  id: 'bottom-sheet',
  title: 'Bottom sheet',
  desc: 'A sheet slides up over a dim backdrop and can be dragged down to close.',
  html: `<div class="bottom-sheet"><button class="btn bt" aria-expanded="false">Share chat</button><div class="sc"></div><div class="sh" role="dialog" aria-label="Share chat"><div class="hd"></div><b>Share this chat</b><p>Anyone with the link can read it. Drag the handle down to close.</p><div class="row" style="justify-content:flex-start"><button class="btn cp">Copy link</button><button class="btn g cl">Close</button></div></div></div>`,
  init(r) {
    const w = q(r, '.bottom-sheet'),
      sh = q(r, '.sh'),
      bt = q(r, '.bt');
    let y0 = 0,
      dy = 0;
    const op = (v) => {
      w.classList.toggle('op', v);
      bt.setAttribute('aria-expanded', v);
      sh.style.translate = '';
      if (v) later(50, () => q(r, '.cp').focus({ preventScroll: true }));
      else bt.focus({ preventScroll: true });
    };
    bt.onclick = () => op(true);
    q(r, '.sc').onclick = () => op(false);
    q(r, '.cl').onclick = () => op(false);
    q(r, '.cp').onclick = (e) => {
      e.target.textContent = 'Link copied';
    };
    drag(q(r, '.hd'), {
      down: (e) => {
        y0 = e.clientY;
        sh.classList.add('dr');
      },
      move: (e) => {
        dy = Math.max(0, e.clientY - y0);
        sh.style.translate = `0 ${dy}px`;
      },
      up: () => {
        sh.classList.remove('dr');
        if (dy > 50) op(false);
        else sh.style.translate = '';
        dy = 0;
      },
    });
    sh.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') op(false);
    });
  },
});
