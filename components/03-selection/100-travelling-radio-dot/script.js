UI.push({
  id: 'travelling-radio-dot',
  title: 'Travelling radio dot',
  desc: 'Instead of one dot vanishing and another appearing, a single dot slides to the new choice.',
  html: `<div class="travelling-radio-dot" role="radiogroup" aria-label="Delivery">${['Standard', 'Express', 'Same day', 'Pick up'].map((t, i) => `<label><input type="radio" name="trd" ${i == 0 ? 'checked' : ''}>${t}</label>`).join('')}<span class="dot"></span></div>`,
  init(r) {
    const d = q(r, '.dot'),
      w = q(r, '.travelling-radio-dot');
    const mv = () => {
      const c = q(w, ':checked');
      if (!c) return;
      d.style.top = c.offsetTop + 6 + 'px';
    };
    qa(w, 'input').forEach((i) => (i.onchange = mv));
    later(30, mv);
  },
});
