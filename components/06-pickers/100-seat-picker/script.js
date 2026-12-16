UI.push({
  id: 'seat-picker',
  title: 'Seat map',
  desc: 'Pick up to four seats on a small cinema map; taken seats are dimmed and the total updates as you choose.',
  html: `<div class="seat-picker"><div class="scr">Screen</div><div class="g" role="group" aria-label="Seats"></div><p aria-live="polite">Choose up to 4 seats</p></div>`,
  init(r) {
    const g = q(r, '.g'),
      p = q(r, 'p'),
      taken = new Set(['A3', 'A4', 'B6', 'C1', 'C2', 'D5', 'D6', 'D7', 'E4']);
    let h = '';
    'ABCDE'.split('').forEach((R) => {
      for (let c = 1; c <= 8; c++) {
        if (c == 5) h += '<span></span>';
        const id = R + c;
        h += `<button aria-pressed="false" ${taken.has(id) ? 'disabled' : ''} aria-label="Seat ${id}${taken.has(id) ? ', taken' : ''}" data-id="${id}"></button>`;
      }
    });
    g.innerHTML = h;
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const on = qa(g, '[aria-pressed="true"]');
      if (b.getAttribute('aria-pressed') == 'false' && on.length >= 4) {
        p.textContent = 'You can pick up to 4 seats';
        return;
      }
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') == 'false');
      const ids = qa(g, '[aria-pressed="true"]').map((x) => x.dataset.id);
      p.textContent = ids.length
        ? `${ids.join(', ')} · ₹${ids.length * 240}`
        : 'Choose up to 4 seats';
    };
  },
});
