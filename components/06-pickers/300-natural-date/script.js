UI.push({
  id: 'natural-date',
  title: 'Type a date in words',
  desc: 'Write “next fri” or “in 3 days” and the field shows the real date it understood, before you commit to it.',
  html: `<div class="natural-date"><label for="natural-date-i">Due</label><input id="natural-date-i" placeholder="e.g. tomorrow, next fri, in 3 days" autocomplete="off"><div class="out" aria-live="polite"></div><div class="ex">${['today', 'tomorrow', 'next fri', 'in 2 weeks', 'dec 31'].map((x) => `<button>${x}</button>`).join('')}</div></div>`,
  init(r) {
    const i = q(r, 'input'),
      o = q(r, '.out'),
      D = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'],
      M = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const parse = (s) => {
      s = s.trim().toLowerCase();
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      let m;
      if (!s) return null;
      if (s == 'today') return d;
      if (s == 'tomorrow' || s == 'tmrw') {
        d.setDate(d.getDate() + 1);
        return d;
      }
      if ((m = s.match(/^in (\d+) (day|week|month)s?$/))) {
        const n = +m[1];
        if (m[2] == 'day') d.setDate(d.getDate() + n);
        else if (m[2] == 'week') d.setDate(d.getDate() + n * 7);
        else d.setMonth(d.getMonth() + n);
        return d;
      }
      if ((m = s.match(/^(next |this )?(sun|mon|tue|wed|thu|fri|sat)[a-z]*$/))) {
        const w = D.indexOf(m[2]);
        let k = (w - d.getDay() + 7) % 7 || 7;
        if (m[1] == 'next ' && k < 7) k += 0;
        d.setDate(d.getDate() + k);
        return d;
      }
      if ((m = s.match(/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* (\d{1,2})$/))) {
        const x = new Date(d.getFullYear(), M.indexOf(m[1]), +m[2]);
        if (x < d) x.setFullYear(x.getFullYear() + 1);
        return x;
      }
      return '?';
    };
    const up = () => {
      const p = parse(i.value);
      o.innerHTML = !p
        ? ''
        : p == '?'
          ? '<small>Try “tomorrow”, “next mon” or “in 3 days”</small>'
          : `<span>${ic('check', 12, 3)} ${new Intl.DateTimeFormat('en', { dateStyle: 'full' }).format(p)}</span>`;
    };
    i.oninput = up;
    qa(r, '.ex button').forEach(
      (b) =>
        (b.onclick = () => {
          i.value = b.textContent;
          up();
          i.focus();
        }),
    );
  },
});
