UI.push({
  id: 'helpful-feedback',
  title: 'Was this helpful?',
  desc: 'A yes thanks you straight away; a no opens a small box asking what was missing.',
  html: `<div class="helpful-feedback"><div class="row"><span aria-live="polite">Was this page helpful?</span><span class="row"><button aria-pressed="false" class="y">Yes</button><button aria-pressed="false" class="n">No</button></span></div><div class="more"><div><textarea aria-label="What was missing?" placeholder="What were you looking for?"></textarea><button class="btn">Send</button></div></div></div>`,
  init(r) {
    const w = q(r, '.helpful-feedback'),
      s = q(w, 'span'),
      y = q(w, '.y'),
      n = q(w, '.n');
    y.onclick = () => {
      y.setAttribute('aria-pressed', 'true');
      n.setAttribute('aria-pressed', 'false');
      w.classList.remove('open');
      s.textContent = 'Thanks for letting us know';
    };
    n.onclick = () => {
      n.setAttribute('aria-pressed', 'true');
      y.setAttribute('aria-pressed', 'false');
      w.classList.add('open');
      s.textContent = 'Sorry about that';
      later(300, () => q(w, 'textarea').focus());
    };
    q(w, '.btn').onclick = () => {
      w.classList.remove('open');
      s.textContent = 'Thanks, we read every reply';
    };
  },
});
