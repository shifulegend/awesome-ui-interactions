UI.push({
  id: 'recurrence-days',
  title: 'Repeat on days',
  desc: 'Tap the days a habit repeats; the sentence below turns the choice into plain words like “Every weekday”.',
  html: `<div class="recurrence-days"><span>Repeat on</span><div class="d" role="group" aria-label="Days">${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d, k) => `<button aria-pressed="${k < 5}" aria-label="${d}" data-k="${k}">${d[0]}</button>`).join('')}</div><div class="pre"><button data-p="weekdays">Weekdays</button>·<button data-p="weekends">Weekends</button>·<button data-p="all">Every day</button></div><p aria-live="polite"></p></div>`,
  init(r) {
    const bs = qa(r, '.d button'),
      p = q(r, 'p'),
      N = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const say = () => {
      const on = bs.map((b) => b.getAttribute('aria-pressed') == 'true');
      const k = on
        .map((x, i) => (x ? i : -1))
        .filter((i) => i >= 0)
        .join();
      p.textContent =
        k == ''
          ? 'Never repeats'
          : k == '0,1,2,3,4,5,6'
            ? 'Every day'
            : k == '0,1,2,3,4'
              ? 'Every weekday'
              : k == '5,6'
                ? 'Every weekend'
                : 'Every ' +
                  on
                    .map((x, i) => (x ? N[i] : ''))
                    .filter(Boolean)
                    .join(', ')
                    .replace(/, ([^,]*)$/, ' and $1');
    };
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
          say();
        }),
    );
    qa(r, '.pre button').forEach(
      (b) =>
        (b.onclick = () => {
          const P = { weekdays: [0, 1, 2, 3, 4], weekends: [5, 6], all: [0, 1, 2, 3, 4, 5, 6] }[
            b.dataset.p
          ];
          bs.forEach((x, i) => x.setAttribute('aria-pressed', P.includes(i)));
          say();
        }),
    );
    say();
  },
});
