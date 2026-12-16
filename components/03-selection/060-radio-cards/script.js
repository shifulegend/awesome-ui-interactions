UI.push({
  id: 'radio-cards',
  title: 'Radio cards',
  desc: 'Each choice is a card that lifts, outlines and gets a tick badge when picked.',
  html: `<div class="radio-cards" role="radiogroup" aria-label="Plan">${[
    ['Free', '₹0'],
    ['Plus', '₹199'],
    ['Team', '₹499'],
  ]
    .map(
      ([t, p], i) =>
        `<label><input type="radio" name="radio-cards" ${i == 1 ? 'checked' : ''}><b>${p}</b>${t}<i aria-hidden="true">${ic('check', 12, 3)}</i></label>`,
    )
    .join('')}</div>`,
  init(r) {},
});
