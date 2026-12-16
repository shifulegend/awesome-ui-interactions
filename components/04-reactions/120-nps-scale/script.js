UI.push({
  id: 'nps-scale',
  title: 'Zero to ten scale',
  desc: 'A 0 to 10 scale where the picked number takes a colour from red to green and the label explains the group.',
  html: `<div class="nps-scale"><div role="radiogroup" aria-label="How likely are you to recommend us?">${Array.from({ length: 11 }, (_, i) => `<button role="radio" aria-checked="false" style="--c:hsl(${i * 12} 75% 45%)">${i}</button>`).join('')}</div><p><span>Not likely</span><span>Very likely</span></p><output aria-live="polite"></output></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      o = q(r, 'output');
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          bs.forEach((x) => x.setAttribute('aria-checked', x == b));
          o.textContent =
            i >= 9
              ? 'Thanks, glad you love it'
              : i >= 7
                ? 'Thanks! What would make it a 10?'
                : 'Sorry to hear it. What went wrong?';
        }),
    );
  },
});
