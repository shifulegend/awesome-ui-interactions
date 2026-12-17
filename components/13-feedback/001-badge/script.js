UI.push({
  id: 'badge',
  title: 'Notification badge',
  desc: 'A count badge through its whole life: appearing, counting up, passing 99, a mention that keeps pulsing, hover on its bell, and being read. Use the buttons to send messages, then open the bell to read them; then pick a state above to try each look.',
  states: ['appear', 'count', 'overflow', 'mention', 'hover', 'read'],
  looks: {
    appear: ['pop', 'drop', 'fade'],
    count: ['roll', 'bump', 'flip', 'slide'],
    overflow: ['plus', 'wide', 'dot'],
    mention: ['pulse', 'ring', 'blink'],
    hover: ['tint', 'wiggle', 'lift'],
    read: ['shrink', 'fade', 'tick'],
  },
  html: `<div class="badge"><div class="k"><button class="bl" type="button">${ic('bell', 22)}<span class="bd" aria-hidden="true"><span class="o"></span><span class="n"></span></span><i class="rg" aria-hidden="true"></i></button><span class="ok" aria-hidden="true">${ic('check', 12)}</span></div><div class="br"><button class="m1" type="button">${ic('plus', 14)}1 message</button><button class="m40" type="button">${ic('plus', 14)}40 messages</button><button class="mn" type="button">${ic('user', 14)}Mention me</button></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      bl = q(r, '.bl'),
      o = q(r, '.o'),
      n = q(r, '.n'),
      sr = q(r, '.sr'),
      CAP = 99,
      MOMENT = 520,
      READ = 600,
      DEMO = { appear: 1, count: 4, overflow: 120, mention: 3, hover: 3, read: 3 };
    lookDefaults(k, this.looks);
    let real = 0,
      c = 0,
      shown = 0,
      tm;
    const say = (t) => (sr.textContent = t);
    const fmt = (v) => (v > CAP ? (k.dataset.overflow == 'dot' ? '' : CAP + '+') : String(v));
    // Show a count; the old number stays in .o so a look can roll it away
    const show = (v) => {
      o.textContent = fmt(shown);
      n.textContent = fmt(v);
      shown = v;
      k.toggleAttribute('data-has', v > 0);
      k.toggleAttribute('data-big', v > CAP);
      bl.setAttribute(
        'aria-label',
        v ? `Notifications, ${v > CAP ? 'more than ' + CAP : v} unread` : 'Notifications',
      );
      replay(k, 'go');
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        if (!k.__life.forced) return show(c);
        // A forced state shows the count it is about
        if (s == 'appear') (show(0), show(DEMO.appear));
        else if (s == 'count') (show(DEMO.count - 1), show(DEMO.count));
        else show(DEMO[s]);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const back = () => L.set(k.hasAttribute('data-urgent') && c ? 'mention' : null);
    const add = (x) => {
      const was = c;
      c += x;
      show(c);
      clearTimeout(tm);
      L.set(!was ? 'appear' : c > CAP && was <= CAP ? 'overflow' : 'count');
      tm = later(MOMENT, back);
      say(`${c} unread`);
    };
    q(r, '.m1').addEventListener('click', () => add(1));
    q(r, '.m40').addEventListener('click', () => add(40));
    q(r, '.mn').addEventListener('click', () => {
      k.dataset.urgent = '';
      add(1);
      say(`Maya mentioned you. ${c} unread`);
    });
    bl.addEventListener('click', () => {
      if (!c) return say('No new notifications');
      c = 0;
      k.removeAttribute('data-urgent');
      clearTimeout(tm);
      L.set('read');
      say('All read');
      tm = later(READ, () => (show(0), L.set(null)));
    });
    show(0);
  },
});
