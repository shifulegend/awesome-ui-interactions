UI.push({
  id: 'calling-rings',
  title: 'Calling rings',
  desc: 'Rings ripple out from a call button while it rings; answer and it turns into a red hang-up.',
  html: `<div class="calling-rings-box"><div class="col"><button class="calling-rings" aria-pressed="false" aria-label="Answer call"><svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></button><span class="hint" style="position:static" aria-live="polite">Incoming call</span></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, '.hint');
    let t,
      n = 0;
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Hang up' : 'Answer call');
      clearInterval(t);
      if (on) {
        n = 0;
        s.textContent = '0:00';
        t = setInterval(() => {
          n++;
          s.textContent = `0:${String(n).padStart(2, '0')}`;
        }, 1000);
      } else s.textContent = 'Incoming call';
    };
  },
});
