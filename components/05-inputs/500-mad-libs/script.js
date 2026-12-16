UI.push({
  id: 'mad-libs',
  title: 'Fill-in-the-blanks form',
  desc: 'The form reads as a sentence; each blank is a real dropdown or field, and a summary updates underneath.',
  html: `<div class="mad-libs"><p>I want a <select aria-label="Trip type"><option>beach</option><option>mountain</option><option>city</option></select> trip for <input aria-label="Number of people" value="2" inputmode="numeric"> people in <select aria-label="Month"><option>March</option><option>April</option><option>May</option></select>.</p><small aria-live="polite"></small></div>`,
  init(r) {
    const [t, m] = qa(r, 'select'),
      n = q(r, 'input'),
      s = q(r, 'small');
    const up = () => {
      n.value = n.value.replace(/\D/g, '').slice(0, 2);
      n.style.width = Math.max(2, n.value.length + 1) + 'ch';
      s.textContent = `Searching ${t.value} stays for ${n.value || '?'} in ${m.value}…`;
    };
    [t, m, n].forEach((e) => e.addEventListener('input', up));
    up();
  },
});
