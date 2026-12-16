UI.push({
  id: 'voice-dictation',
  title: 'Dictation button',
  desc: 'The mic pulses while listening and words appear in the box one at a time. This demo plays a scripted sentence.',
  html: `<div class="voice-dictation"><div class="f"><textarea aria-label="Note"></textarea><button aria-pressed="false" aria-label="Start dictation">${ic('mic', 18, 2)}</button></div><small aria-live="polite">Tap the mic (demo text)</small></div>`,
  init(r) {
    const a = q(r, 'textarea'),
      b = q(r, 'button'),
      s = q(r, 'small'),
      W = 'Remind me to call the bank about the new card on Friday'.split(' ');
    let t,
      k = 0;
    const stop = () => {
      clearInterval(t);
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', 'Start dictation');
      s.textContent = 'Tap the mic (demo text)';
    };
    b.onclick = () => {
      if (b.getAttribute('aria-pressed') == 'true') {
        stop();
        return;
      }
      b.setAttribute('aria-pressed', 'true');
      b.setAttribute('aria-label', 'Stop dictation');
      s.textContent = 'Listening…';
      if (k >= W.length) {
        k = 0;
        a.value = '';
      }
      t = setInterval(
        () => {
          a.value += (a.value && !a.value.endsWith(' ') ? ' ' : '') + W[k++];
          if (k >= W.length) {
            a.value += '.';
            stop();
          }
        },
        RM ? 60 : 260,
      );
    };
  },
});
