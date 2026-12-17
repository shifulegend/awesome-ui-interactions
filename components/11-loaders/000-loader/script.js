UI.push({
  id: 'loader',
  title: 'Loader',
  desc: 'One loader through its whole life: appearing, spinning, taking longer than usual, finishing, failing and leaving. Press Sync now, or pick a state above it and try each look.',
  states: ['enter', 'loading', 'slow', 'success', 'error', 'leave'],
  looks: {
    enter: ['wait', 'fade', 'scale'],
    loading: ['ring', 'arc', 'dots', 'bars', 'pulse', 'orbit'],
    slow: ['note', 'bar', 'breathe'],
    success: ['tick', 'fill', 'fade'],
    error: ['cross', 'shake', 'retry'],
    leave: ['fade', 'shrink', 'lift'],
  },
  html: `<div class="loader"><div class="k"><div class="ld" aria-hidden="true"><span class="ico">${ic('cloud', 30, 1.75)}</span><span class="sp"><svg class="rg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" class="tr"/><circle cx="20" cy="20" r="16" class="ar" pathLength="100"/></svg><span class="dt"><i></i><i></i><i></i></span><span class="bs"><i></i><i></i><i></i><i></i></span><span class="pl"></span><span class="ob"><i></i><i></i></span></span><svg class="ok" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" class="bg"/><path d="M12.5 20.5l5 5 10-10.5" pathLength="1"/></svg><span class="er">${ic('xc', 34, 1.75)}</span></div><i class="pb" aria-hidden="true"></i><p class="ms" role="status">Last synced 2 hours ago</p><button class="b" type="button"><span class="b1">Sync now</span><span class="b2">Try again</span></button></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      ms = q(r, '.ms'),
      b = q(r, '.b');
    lookDefaults(k, this.looks);
    const TXT = {
      idle: 'Last synced 2 hours ago',
      enter: 'Syncing your files',
      loading: 'Syncing your files',
      slow: 'Still syncing. Large files take a little longer.',
      success: 'All 24 files are up to date',
      error: 'Couldn’t reach the server',
      leave: 'All 24 files are up to date',
    };
    let run = 0,
      T = [];
    const busy = (s) => ['enter', 'loading', 'slow'].includes(s);
    const L = life(k, {
      settle: { success: 1400, leave: 320 },
      onState: (s, from) => {
        const t = from == 'leave' ? 'Synced just now' : TXT[s];
        if (t && ms.textContent != t) ((ms.textContent = t), replay(ms, 'go'));
        b.disabled = busy(s);
        b.setAttribute('aria-busy', busy(s));
        // After the tick has shown for a moment, the result leaves on its own
        if (from == 'success' && ['idle', 'hover', 'focus', 'press'].includes(s) && L)
          L.set('leave');
      },
    });
    const at = (ms_, f) => T.push(later(RM ? Math.min(ms_, 300) : ms_, f));
    b.addEventListener('click', () => {
      T.forEach(clearTimeout);
      T = [];
      const n = run++ % 3;
      L.set('enter');
      at(260, () => L.set('loading'));
      // Every third sync is slow and every third one fails, so each state can be seen in use
      if (n == 1) (at(1600, () => L.set('slow')), at(3400, () => L.set('success')));
      else at(1500, () => L.set(n == 2 ? 'error' : 'success'));
    });
  },
});
