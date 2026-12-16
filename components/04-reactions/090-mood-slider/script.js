UI.push({
  id: 'mood-slider',
  title: 'Mood slider',
  desc: 'Drag the slider and the face changes its mouth, eyebrows and colour to match how you feel.',
  html: `<div class="mood-slider"><svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="currentColor"/><circle cx="22" cy="26" r="4" fill="#222"/><circle cx="42" cy="26" r="4" fill="#222"/><path class="m" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/><path class="e" fill="none" stroke="#222" stroke-width="3" stroke-linecap="round"/></svg><input type="range" min="0" max="100" value="50" aria-label="How was your day?"><b aria-live="polite">Okay</b></div>`,
  init(r) {
    const i = q(r, 'input'),
      m = q(r, '.m'),
      e = q(r, '.e'),
      s = q(r, 'svg'),
      b = q(r, 'b');
    const up = () => {
      const v = i.value / 100,
        c = 46 + (v - 0.5) * 28;
      m.setAttribute('d', `M20 44 Q32 ${c} 44 44`);
      const t = (v - 0.5) * 6;
      e.setAttribute('d', `M16 ${17 + t} L27 ${17 - t} M37 ${17 - t} L48 ${17 + t}`);
      const h = Math.round(v * 120);
      s.style.color = `hsl(${h} 80% 55%)`;
      i.style.setProperty('--c', `hsl(${h} 80% 45%)`);
      b.textContent = ['Awful', 'Not great', 'Okay', 'Good', 'Brilliant'][
        Math.min(4, Math.floor(v * 5))
      ];
    };
    i.oninput = up;
    up();
  },
});
