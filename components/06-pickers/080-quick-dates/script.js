UI.push({
  id: 'quick-dates',
  title: 'Quick date choices',
  desc: 'Common choices like Tomorrow or Next Monday show the real date underneath, so nobody has to count days.',
  html: `<div class="quick-dates"><span>Remind me</span><div class="c" role="group" aria-label="When"></div><p aria-live="polite"></p></div>`,
  init(r) {
    const c = q(r, '.c'),
      p = q(r, 'p'),
      T = new Date(),
      f = new Intl.DateTimeFormat('en', { weekday: 'short', day: 'numeric', month: 'short' });
    const add = (n) => {
      const d = new Date(T);
      d.setDate(d.getDate() + n);
      return d;
    };
    const nextDow = (w) => {
      const d = new Date(T);
      d.setDate(d.getDate() + ((w - d.getDay() + 7) % 7 || 7));
      return d;
    };
    const O = [
      [
        'Later today',
        (() => {
          const d = new Date(T);
          d.setHours(Math.min(T.getHours() + 3, 22), 0);
          return d;
        })(),
        1,
      ],
      ['Tomorrow', add(1)],
      ['This weekend', nextDow(6)],
      ['Next Monday', nextDow(1)],
      ['In a month', add(30)],
    ];
    c.innerHTML = O.map(
      ([n, d, t], k) =>
        `<button data-k="${k}" aria-pressed="false">${n}<small>${t ? d.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }) : f.format(d)}</small></button>`,
    ).join('');
    c.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      qa(c, 'button').forEach((x) => x.setAttribute('aria-pressed', x == b));
      const [n, d] = O[+b.dataset.k];
      p.textContent = `Reminder set for ${new Intl.DateTimeFormat('en', { dateStyle: 'full' }).format(d)}`;
    };
  },
});
