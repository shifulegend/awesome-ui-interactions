UI.push({
  id: 'skeleton-handoff',
  title: 'Skeleton handoff',
  desc: 'A light band sweeps the placeholders, and its last pass uncovers the real card.',
  html: `<div class="skeleton-handoff"><div class="ct"><div class="im"><i></i></div><div class="rw"><div class="av"></div><div class="tx"><b>Halo lamp — Studio</b><small>Desk light, warm 2700K</small></div></div><p class="tx">Brushed aluminium with a dimmable ring and USB-C power.</p></div>
<div class="sk"><div class="im"></div><div class="rw"><div class="av"></div><div style="flex:1;background:none"><div class="ln" style="width:80%"></div><div class="ln" style="width:55%"></div></div></div><div class="ln" style="width:95%;margin-top:12px"></div><div class="ln" style="width:70%"></div></div><div class="band"></div></div><button class="btn g skeleton-handoff-r">Replay</button>`,
  init(r) {
    const c = q(r, '.skeleton-handoff');
    let tm = [];
    const run = () => {
      tm.forEach(clearTimeout);
      c.classList.remove('rv', 'ld');
      void c.offsetWidth;
      c.classList.add('ld');
      tm = [later(RM ? 50 : 1800, () => c.classList.add('rv'))];
    };
    q(r, '.skeleton-handoff-r').onclick = run;
    r.addEventListener('seen', run);
  },
});
