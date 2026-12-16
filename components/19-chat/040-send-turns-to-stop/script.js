UI.push({
  id: 'send-turns-to-stop',
  title: 'Send turns to stop',
  desc: 'While a reply is generating, the arrow becomes a stop square with a ring around it.',
  html: `<div><div class="send-turns-to-stop"><span class="tx">Plan a three-day trip</span><button aria-label="Send"><svg class="rg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/></svg>${ic('arU', 18, 2.6).replace('<svg', '<svg class="ar"')}<span class="sq"></span></button></div><p class="send-turns-to-stop-s" aria-live="polite">Press send</p></div>`,
  init(r) {
    const w = q(r, '.send-turns-to-stop'),
      b = q(r, 'button'),
      s = q(r, '.send-turns-to-stop-s'),
      c = q(r, '.rg circle');
    let tm;
    const end = (t) => {
      w.classList.remove('on');
      b.setAttribute('aria-label', 'Send');
      s.textContent = t;
      clearTimeout(tm);
    };
    b.onclick = () => {
      if (w.classList.contains('on')) return end('Stopped. Press send to try again');
      w.classList.add('on');
      b.setAttribute('aria-label', 'Stop generating');
      s.textContent = 'Generating a reply…';
      tm = later(3000, () => end('Reply finished'));
    };
  },
});
