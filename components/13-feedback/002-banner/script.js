UI.push({
  id: 'banner',
  title: 'Banner',
  desc: 'A banner across the top of a page through its whole life: arriving, a warning that asks for attention, hover and focus holding its timer, its action working, done, and leaving. Show either banner, act on it or close it, or pick a state above to try each look.',
  states: ['enter', 'alert', 'hover', 'focus', 'busy', 'done', 'leave'],
  looks: {
    enter: ['drop', 'fade', 'grow', 'slide'],
    alert: ['pulse', 'stripe', 'ring'],
    hover: ['tint', 'lift', 'hold'],
    focus: ['ring', 'glow', 'fill'],
    busy: ['bar', 'dots', 'spin'],
    done: ['tick', 'flash', 'calm'],
    leave: ['slide', 'fade', 'shrink'],
  },
  html: `<div class="banner"><div class="sl"><p class="em">No messages right now</p><div class="k" role="region" aria-label="Site message"><span class="ik" aria-hidden="true"></span><span class="tx"></span><button class="ac" type="button"></button><button class="cl" type="button" aria-label="Close message">${ic('x', 16, 2.2)}</button><i class="tm" aria-hidden="true"></i><i class="pg" aria-hidden="true"></i><span class="ps" aria-hidden="true">Paused</span></div></div><div class="bt"><button class="btn g su" type="button">Show update</button><button class="btn g sw" type="button">Show warning</button></div><p class="sr" role="status"></p></div>`,
  init(r) {
    const k = q(r, '.k'),
      ik = q(r, '.ik'),
      tx = q(r, '.tx'),
      ac = q(r, '.ac'),
      sr = q(r, '.sr'),
      LIFE = RM ? 9000 : 6000,
      ENTER = 420,
      ALERT = 900,
      BUSY = 1600,
      DONE = 1400,
      LEAVE = 320,
      KIND = {
        info: {
          icon: 'info',
          text: 'Version 2.4 is ready.',
          act: 'Restart',
          busy: 'Restarting',
          done: 'You’re on version 2.4.',
        },
        warn: {
          icon: 'warn',
          text: 'You’ll be signed out in 2 minutes.',
          act: 'Stay signed in',
          busy: 'Keeping you signed in',
          done: 'You’re still signed in.',
        },
      };
    lookDefaults(k, this.looks);
    let real = 0,
      demo = 0,
      kind = null,
      mode = 'ask',
      left = LIFE,
      since = 0,
      tm,
      clock;
    // Draw the banner for a kind of message and a step of its action
    const paint = (kd, md) => {
      const m = KIND[kd];
      k.toggleAttribute('data-warn', kd == 'warn');
      k.dataset.mode = md;
      ik.innerHTML = ic(md == 'done' ? 'check' : md == 'busy' ? 'refresh' : m.icon, 18, 2);
      tx.textContent = md == 'done' ? m.done : md == 'busy' ? m.busy : m.text;
      ac.textContent = m.act;
      ac.hidden = md != 'ask';
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        q(r, '.fx-on')?.classList.remove('fx-on');
        // Back to live: the real banner, or none
        if (!k.__life.forced) {
          if (demo) {
            demo = 0;
            k.toggleAttribute('data-up', !!kind);
            if (kind) paint(kind, mode);
          }
          return;
        }
        demo = 1;
        k.toggleAttribute('data-up', true);
        paint(
          s == 'alert' ? 'warn' : kind || 'info',
          s == 'busy' ? 'busy' : s == 'done' ? 'done' : 'ask',
        );
        if (s == 'focus') ac.classList.add('fx-on');
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms, then) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(ms, () => {
        if (k.dataset.state == s) L.set(null);
        then && then();
      });
    };
    // The timer runs only while nobody is pointing at or inside the banner
    const run = () => {
      clearTimeout(clock);
      k.style.setProperty('--life', LIFE + 'ms');
      since = Date.now();
      k.removeAttribute('data-held');
      clock = later(left, () => hide());
    };
    const hold = () => {
      if (!kind || kind == 'warn' || mode != 'ask' || k.hasAttribute('data-held')) return;
      clearTimeout(clock);
      left = Math.max(0, left - (Date.now() - since));
      k.toggleAttribute('data-held', true);
    };
    const resume = () => {
      if (!k.hasAttribute('data-held') || k.matches(':focus-within')) return;
      run();
    };
    const show = (kd) => {
      clearTimeout(clock);
      kind = kd;
      mode = 'ask';
      left = LIFE;
      paint(kd, mode);
      k.toggleAttribute('data-up', true);
      k.toggleAttribute('data-timed', kd == 'info');
      replay(k, 'go');
      sr.textContent = KIND[kd].text;
      moment('enter', ENTER, () => kd == 'warn' && kind == 'warn' && moment('alert', ALERT));
      if (kd == 'info') run();
    };
    const hide = () => {
      if (!kind) return;
      clearTimeout(clock);
      kind = null;
      k.removeAttribute('data-timed');
      k.removeAttribute('data-held');
      // Focus inside goes back to the buttons that brought it
      if (k.contains(document.activeElement)) q(r, '.su').focus();
      moment('leave', LEAVE, () => !kind && k.removeAttribute('data-up'));
    };
    ac.addEventListener('click', () => {
      if (mode != 'ask' || !kind) return;
      clearTimeout(clock);
      k.removeAttribute('data-timed');
      const kd = kind;
      mode = 'busy';
      paint(kd, mode);
      sr.textContent = KIND[kd].busy;
      L.set('busy');
      tm = later(BUSY, () => {
        if (kind != kd) return;
        mode = 'done';
        paint(kd, mode);
        sr.textContent = KIND[kd].done;
        moment('done', DONE, hide);
      });
    });
    q(r, '.cl').addEventListener('click', hide);
    q(r, '.su').addEventListener('click', () => show('info'));
    q(r, '.sw').addEventListener('click', () => show('warn'));
    k.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && hold());
    k.addEventListener('pointerleave', resume);
    k.addEventListener('focusin', hold);
    k.addEventListener('focusout', () => later(0, resume));
    k.addEventListener('keydown', (e) => e.key == 'Escape' && hide());
  },
});
