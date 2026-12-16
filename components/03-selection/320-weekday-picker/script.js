UI.push({
  id: 'weekday-picker',
  title: 'Weekday picker',
  desc: 'Pick the days a habit repeats; the summary below says it in plain words, like Weekdays or Every day.',
  html: `<div class="weekday-picker"><div role="group" aria-label="Repeat on">${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => `<button aria-pressed="false" aria-label="${d}">${d[0]}</button>`).join('')}</div><div class="q"><button data-p="0,1,2,3,4">Weekdays</button><button data-p="5,6">Weekends</button></div><small aria-live="polite">Never</small></div>`,
  init(r) {
    const ds = qa(r, '[role=group] button'),
      s = q(r, 'small'),
      N = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const up = () => {
      const on = ds
          .map((d, i) => (d.getAttribute('aria-pressed') == 'true' ? i : -1))
          .filter((i) => i >= 0),
        k = on.join();
      s.textContent = !on.length
        ? 'Never'
        : on.length == 7
          ? 'Every day'
          : k == '0,1,2,3,4'
            ? 'Weekdays'
            : k == '5,6'
              ? 'Weekends'
              : on.map((i) => N[i]).join(', ');
    };
    ds.forEach(
      (d) =>
        (d.onclick = () => {
          d.setAttribute('aria-pressed', d.getAttribute('aria-pressed') != 'true');
          up();
        }),
    );
    qa(r, '.q button').forEach(
      (b) =>
        (b.onclick = () => {
          const p = b.dataset.p.split(',').map(Number);
          ds.forEach((d, i) => d.setAttribute('aria-pressed', p.includes(i)));
          up();
        }),
    );
  },
});
