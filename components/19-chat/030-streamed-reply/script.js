UI.push({
  id: 'streamed-reply',
  title: 'Streamed reply',
  desc: 'Words arrive in small bursts behind a blinking caret, and you can stop at any time.',
  html: `<div class="cw streamed-reply"><div class="ms"><div class="bu me">Why use a small model?</div><div class="bu ai" aria-live="polite"><span class="tx"></span><span class="ca"></span></div></div><div class="row"><button class="btn go">Ask again</button><button class="btn g st" disabled>Stop</button></div></div>`,
  init(r) {
    const tx = q(r, '.tx'),
      ca = q(r, '.ca'),
      go = q(r, '.go'),
      st = q(r, '.st'),
      W =
        'Small models run on your own machine, answer fast, cost nothing per message and keep your chats private. With good retrieval they handle most everyday questions well.'.split(
          ' ',
        );
    let tm,
      i = 0;
    const stop = () => {
      clearTimeout(tm);
      ca.style.display = 'none';
      st.disabled = true;
      go.disabled = false;
    };
    const tick = () => {
      const n = 1 + Math.floor(Math.random() * 3);
      tx.textContent += (i ? ' ' : '') + W.slice(i, i + n).join(' ');
      i += n;
      if (i >= W.length) return stop();
      tm = later(60 + Math.random() * 120, tick);
    };
    const run = () => {
      clearTimeout(tm);
      i = 0;
      tx.textContent = '';
      ca.style.display = '';
      st.disabled = false;
      go.disabled = true;
      tm = later(300, tick);
    };
    go.onclick = run;
    st.onclick = () => {
      stop();
      tx.textContent += ' …';
    };
    r.addEventListener('seen', run);
  },
});
