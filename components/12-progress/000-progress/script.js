UI.push({
  id: 'progress',
  title: 'Progress bar',
  desc: 'An upload through its whole life: the wait before the first byte, steady progress, a stall, a pause, a failure with a retry, and done. Press Upload; every second run fails once so you can retry.',
  states: ['start', 'progress', 'stall', 'paused', 'error', 'success'],
  looks: {
    start: ['grow', 'chase', 'shimmer'],
    progress: ['smooth', 'steps', 'glow', 'follow'],
    stall: ['pulse', 'stripes', 'hint'],
    paused: ['dim', 'grey', 'icon'],
    error: ['red', 'shake', 'notch'],
    success: ['green', 'tick', 'fold'],
  },
  html: `<div class="progress"><div class="k"><div class="hd">${ic('file', 20)}<p><b>holiday-photos.zip</b><small class="ms" role="status">Ready to upload, 48 MB</small></p><button class="go" type="button"><span class="gl">Upload</span></button></div><div class="tr" role="progressbar" aria-label="Upload progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i class="fi"></i><i class="ch"></i><i class="ch"></i><span class="pc">0%</span>${ic('pause', 12)}${ic('check', 12)}</div></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      tr = q(r, '.tr'),
      ms = q(r, '.ms'),
      go = q(r, '.go'),
      gl = q(r, '.gl'),
      pc = q(r, '.pc');
    lookDefaults(k, this.looks);
    const MB = 48,
      STALL_AT = 46,
      FAIL_AT = 72,
      TICK = 110,
      // What each forced state shows
      DEMO = { start: 0, progress: 0.6, stall: 0.46, paused: 0.6, error: 0.72, success: 1 },
      BTN = {
        idle: 'Upload',
        start: 'Cancel',
        progress: 'Pause',
        stall: 'Pause',
        paused: 'Resume',
        error: 'Retry',
        success: 'Done',
      };
    let real = 0,
      v = 0,
      runs = 0,
      failed = false,
      stalled = false,
      tm;
    const show = (x) => {
      v = x;
      const p = Math.round(x * 100);
      k.style.setProperty('--v', x);
      pc.textContent = p + '%';
      tr.setAttribute('aria-valuenow', p);
    };
    const say = (s) => {
      const p = Math.round(v * 100),
        got = Math.round(v * MB);
      ms.textContent =
        {
          start: 'Connecting…',
          progress: `${got} of ${MB} MB`,
          stall: 'Taking longer than usual…',
          paused: `Paused at ${got} of ${MB} MB`,
          error: `Upload failed at ${p}%. The connection dropped.`,
          success: 'Uploaded',
        }[s] || `Ready to upload, ${MB} MB`;
      gl.textContent = BTN[s] || BTN.idle;
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        say(s);
        if (s == 'error' && k.dataset.error == 'shake') replay(tr, 'nw');
        if (real) return;
        clearInterval(tm);
        if (s in DEMO) show(DEMO[s]);
        else show(0);
        say(s);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const step = () => {
      if (!stalled && v >= STALL_AT / 100 && v < (STALL_AT + 3) / 100) {
        stalled = true;
        L.set('stall');
        clearInterval(tm);
        tm = later(RM ? 300 : 1600, run);
        return;
      }
      if (failed && v >= FAIL_AT / 100) {
        failed = false;
        clearInterval(tm);
        L.set('error');
        return;
      }
      show(Math.min(1, v + 0.025));
      if (k.dataset.state == 'stall') L.set('progress');
      say('progress');
      if (v >= 1) {
        clearInterval(tm);
        L.set('success');
        tm = later(2400, () => (show(0), L.set(null)));
      }
    };
    const run = () => {
      clearInterval(tm);
      L.set('progress');
      tm = setInterval(step, TICK);
    };
    go.addEventListener('click', () => {
      const s = k.dataset.state;
      if (s == 'progress' || s == 'stall') (clearInterval(tm), L.set('paused'));
      else if (s == 'paused' || s == 'error') run();
      else if (s == 'start') (clearTimeout(tm), show(0), L.set(null));
      else if (s == 'success') (clearTimeout(tm), show(0), L.set(null));
      else {
        // A fresh upload: every second one drops the connection once
        runs++;
        failed = runs % 2 == 0;
        stalled = false;
        show(0);
        L.set('start');
        tm = later(RM ? 200 : 900, run);
      }
    });
    show(0);
  },
});
