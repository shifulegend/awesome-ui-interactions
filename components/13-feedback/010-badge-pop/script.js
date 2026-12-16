UI.push({
  id: 'badge-pop',
  title: 'Badge pop',
  desc: 'The unread badge pops each time the count rises and shrinks away at zero.',
  html: `<div class="badge-pop-w"><div class="badge-pop"><button class="ib" aria-label="Inbox, 2 unread">${ic('bell', 24)}</button><span class="bd" aria-hidden="true">2</span></div><div class="row"><button class="btn g ad">New message</button><button class="btn g rd">Read all</button></div></div>`,
  init(r) {
    const bd = q(r, '.bd'),
      ib = q(r, '.ib');
    let n = 2;
    const draw = (p) => {
      bd.textContent = n > 9 ? '9+' : n;
      bd.classList.toggle('z', !n);
      ib.setAttribute('aria-label', `Inbox, ${n} unread`);
      if (p && n) replay(bd, 'pop');
    };
    q(r, '.ad').onclick = () => {
      n++;
      draw(1);
    };
    q(r, '.rd').onclick = () => {
      n = 0;
      draw();
    };
    ib.onclick = () => {
      if (n) {
        n--;
        draw();
      }
    };
  },
});
