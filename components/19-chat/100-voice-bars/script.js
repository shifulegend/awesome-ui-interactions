UI.push({
  id: 'voice-bars',
  title: 'Voice bars',
  desc: 'Tap record and the bars dance like a live voice level; tap again to stop.',
  html: `<div class="voice-bars-box"><div class="voice-bars"><div class="bs">${[30, 48, 22, 56, 38, 52, 26, 44, 34].map((h, i) => `<i style="--h:${h}px;animation-delay:${i * -0.13}s"></i>`).join('')}</div><button aria-label="Start recording" aria-pressed="false">${ic('mic', 22)}</button><span class="t">Tap to record</span></div></div>`,
  init(r) {
    const w = q(r, '.voice-bars'),
      b = q(r, 'button'),
      t = q(r, '.t');
    let s = 0,
      tm;
    b.onclick = () => {
      const on = !w.classList.contains('on');
      w.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Stop recording' : 'Start recording');
      clearInterval(tm);
      if (on) {
        s = 0;
        t.textContent = '0:00';
        tm = setInterval(() => {
          s++;
          t.textContent = `0:${String(s).padStart(2, '0')}`;
          if (s >= 59) b.click();
        }, 1000);
      } else t.textContent = 'Saved a ' + s + ' second note';
    };
  },
});
