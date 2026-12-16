UI.push({
  id: 'plan-radio-list',
  title: 'Highlighted radio list',
  desc: 'A tinted band with an accent edge glides to whichever row you pick.',
  html: `<div class="plan-radio-list" role="radiogroup" aria-label="Storage"><span class="hl"></span>${[
    ['50 GB', '₹59'],
    ['200 GB', '₹149'],
    ['2 TB', '₹449'],
  ]
    .map(
      ([t, p], i) =>
        `<label><input type="radio" name="prl" ${i == 1 ? 'checked' : ''}>${t}<b>${p}/mo</b></label>`,
    )
    .join('')}</div>`,
  init(r) {
    const h = q(r, '.hl');
    const mv = () => {
      const l = q(r, ':checked')?.parentNode;
      if (!l) return;
      h.style.top = l.offsetTop + 'px';
      h.style.height = l.offsetHeight + 'px';
    };
    qa(r, 'input').forEach((i) => (i.onchange = mv));
    later(30, mv);
  },
});
