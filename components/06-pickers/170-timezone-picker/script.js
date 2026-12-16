UI.push({
  id: 'timezone-picker',
  title: 'Time zone picker',
  desc: 'Each city shows its current local time with a sun or moon, so you see at a glance who is awake before you choose.',
  html: `<div class="timezone-picker"><input aria-label="Search cities" placeholder="Search a city"><ul></ul></div>`,
  init(r) {
    const Z = [
        ['Kolkata', 'Asia/Kolkata'],
        ['London', 'Europe/London'],
        ['New York', 'America/New_York'],
        ['San Francisco', 'America/Los_Angeles'],
        ['Tokyo', 'Asia/Tokyo'],
        ['Dubai', 'Asia/Dubai'],
        ['Sydney', 'Australia/Sydney'],
        ['Berlin', 'Europe/Berlin'],
        ['São Paulo', 'America/Sao_Paulo'],
        ['Nairobi', 'Africa/Nairobi'],
      ],
      ul = q(r, 'ul'),
      inp = q(r, 'input');
    let sel = 'Asia/Kolkata';
    const draw = () => {
      const v = inp.value.trim().toLowerCase(),
        now = new Date();
      const L = Z.filter((z) => z[0].toLowerCase().includes(v));
      ul.innerHTML =
        L.map(([c, z]) => {
          let t = '',
            h = 12;
          try {
            t = now.toLocaleTimeString('en', { timeZone: z, hour: 'numeric', minute: '2-digit' });
            h = +now.toLocaleString('en', { timeZone: z, hour: 'numeric', hour12: false }) % 24;
          } catch (e) {}
          const nm = v
            ? escH(c).replace(
                new RegExp('(' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'),
                '<mark>$1</mark>',
              )
            : escH(c);
          return `<li><button aria-pressed="${z == sel}" data-z="${z}"><i aria-hidden="true">${h >= 7 && h < 19 ? '☀️' : '🌙'}</i><span>${nm}</span><small>${t}</small></button></li>`;
        }).join('') || '<li style="padding:8px;color:var(--mute)">No city found</li>';
    };
    inp.oninput = draw;
    ul.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        sel = b.dataset.z;
        draw();
      }
    };
    draw();
    const t = setInterval(() => {
      if (!r.isConnected) return clearInterval(t);
      draw();
    }, 30000);
  },
});
