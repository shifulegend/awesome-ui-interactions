UI.push({
  id: 'poll-vote',
  title: 'Poll vote',
  desc: 'Voting reveals every option’s share as bars that grow behind the labels.',
  html: `<div class="poll-vote"><p>Best time for the team lunch?</p>${['12:30', '1:00', '1:30'].map((t) => `<button aria-pressed="false"><span>${t}</span><b></b></button>`).join('')}<small aria-live="polite">31 votes · tap to vote</small></div>`,
  init(r) {
    const w = q(r, '.poll-vote'),
      bs = qa(w, 'button'),
      base = [9, 14, 8],
      s = q(w, 'small');
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          if (w.classList.contains('voted')) return;
          b.setAttribute('aria-pressed', 'true');
          const v = base.map((x, k) => x + (k == i ? 1 : 0)),
            t = v.reduce((a, b) => a + b);
          bs.forEach((x, k) => {
            const p = v[k] / t;
            x.style.setProperty('--p', p);
            q(x, 'b').textContent = Math.round(p * 100) + '%';
          });
          w.classList.add('voted');
          s.textContent = t + ' votes · you voted ' + q(b, 'span').textContent;
        }),
    );
  },
});
