UI.push({
  id: 'likert-scale',
  title: 'Agree or disagree',
  desc: 'Circles grow toward each end of the scale, so the strong answers look strong before you read a word.',
  html: `<div class="likert-scale"><p>The new layout is easier to use.</p><div role="radiogroup" aria-label="The new layout is easier to use">${[
    ['Strongly disagree', 34, '#e6261f'],
    ['Disagree', 26, '#e6261f'],
    ['Neutral', 20, 'var(--mute)'],
    ['Agree', 26, '#00a05a'],
    ['Strongly agree', 34, '#00a05a'],
  ]
    .map(
      ([t, s, c]) =>
        `<button role="radio" aria-checked="false" aria-label="${t}" style="--s:${s}px;--c:${c}"></button>`,
    )
    .join('')}</div><footer><span>Disagree</span><span>Agree</span></footer></div>`,
  init(r) {
    const bs = qa(r, 'button');
    bs.forEach(
      (x) => (x.onclick = () => bs.forEach((y) => y.setAttribute('aria-checked', y == x))),
    );
  },
});
