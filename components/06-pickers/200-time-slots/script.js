UI.push({
  id: 'time-slots',
  title: 'Appointment slots',
  desc: 'Pick a day and the free times for it slide in; booked times stay visible but struck through.',
  html: `<div class="time-slots"><span>Choose a time</span><div class="days" role="group" aria-label="Day"></div><div class="s" role="group" aria-label="Time"></div><p aria-live="polite"></p></div>`,
  init(r) {
    const D = q(r, '.days'),
      S = q(r, '.s'),
      p = q(r, 'p'),
      T = new Date(),
      f = new Intl.DateTimeFormat('en', { weekday: 'short' }),
      times = ['9:00', '9:30', '10:00', '11:30', '1:00', '2:30', '3:00', '4:00', '5:30'];
    let day = 0;
    D.innerHTML = [0, 1, 2, 3]
      .map((k) => {
        const d = new Date(T);
        d.setDate(d.getDate() + k + 1);
        return `<button data-k="${k}" aria-pressed="${!k}" aria-label="${d.toDateString()}"><small>${f.format(d)}</small>${d.getDate()}</button>`;
      })
      .join('');
    const slots = () => {
      S.innerHTML = times
        .map(
          (t, k) =>
            `<button style="--k:${k}" aria-pressed="false" ${(k * 7 + day * 3) % 4 == 0 ? 'disabled' : ''}>${t}</button>`,
        )
        .join('');
      p.textContent = '';
    };
    D.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      day = +b.dataset.k;
      qa(D, 'button').forEach((x) => x.setAttribute('aria-pressed', x == b));
      slots();
    };
    S.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      qa(S, 'button').forEach((x) => x.setAttribute('aria-pressed', x == b));
      p.textContent = `${q(D, '[aria-pressed="true"]').getAttribute('aria-label')} at ${b.textContent}`;
    };
    slots();
  },
});
