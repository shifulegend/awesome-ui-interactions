UI.push({
  id: 'dialog',
  title: 'Dialog',
  desc: 'One confirm dialog through its whole life: opening over a dimmed page, working after you confirm, a nudge when you tap outside it, and closing. Press Delete project, or pick a state above it and try each look.',
  states: ['open', 'scrim', 'busy', 'nudge', 'close'],
  looks: {
    open: ['scale', 'rise', 'drop', 'spring', 'blur'],
    scrim: ['dim', 'blur', 'tint'],
    busy: ['spinner', 'dots', 'bar'],
    nudge: ['shake', 'pulse', 'bounce'],
    close: ['fade', 'shrink', 'sink'],
  },
  html: `<div class="dialog"><div class="pg" aria-hidden="true"><i></i><i></i><i></i></div><button class="tg" type="button">${ic('bin', 16)}Delete project</button><div class="k"><div class="sc"></div><div class="dl" role="alertdialog" aria-modal="true" aria-labelledby="dialog-h" aria-describedby="dialog-p"><h4 id="dialog-h">Delete this project?</h4><p id="dialog-p">Its 12 files go with it, and this can’t be undone.</p><div class="ac"><button class="no" type="button">Cancel</button><button class="ok" type="button"><span class="lb">Delete</span><span class="sp" aria-hidden="true"></span><span class="dt" aria-hidden="true"><i></i><i></i><i></i></span><i class="br" aria-hidden="true"></i></button></div></div></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      tg = q(r, '.tg'),
      no = q(r, '.no'),
      ok = q(r, '.ok');
    lookDefaults(k, this.looks);
    const SHOWN = ['open', 'scrim', 'busy', 'nudge'];
    let T = [];
    const at = (ms, f) => T.push(later(RM ? 0 : ms, f));
    const L = life(k, {
      onState: (s, from) => {
        const shown = SHOWN.includes(s);
        k.inert = !shown;
        ok.disabled = no.disabled = s == 'busy';
        ok.setAttribute('aria-busy', s == 'busy');
        if (shown && !SHOWN.includes(from)) replay(k, 'in');
      },
    });
    const close = () => {
      T.forEach(clearTimeout);
      L.set('close');
      at(280, () => L.set(null));
      tg.focus({ preventScroll: true });
    };
    tg.addEventListener('click', () => {
      T.forEach(clearTimeout);
      L.set('open');
      later(30, () => no.focus({ preventScroll: true }));
    });
    no.addEventListener('click', close);
    ok.addEventListener('click', () => {
      L.set('busy');
      at(1300, close);
    });
    // Tapping outside a dialog that needs an answer nudges it instead of closing it
    q(r, '.sc').addEventListener('click', () => {
      if (k.dataset.state != 'open') return;
      L.set('nudge');
      at(420, () => k.dataset.state == 'nudge' && L.set('open'));
    });
    k.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && k.dataset.state != 'busy') close();
      if (e.key == 'Tab') {
        e.preventDefault();
        (document.activeElement == no ? ok : no).focus();
      }
    });
    k.inert = true;
  },
});
