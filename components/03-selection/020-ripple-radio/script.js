UI.push({
  id: 'ripple-radio',
  title: 'Ripple radio',
  desc: 'The chosen dot springs in and a ring pulses out from it.',
  html: `<fieldset class="ripple-radio"><legend class="sr">Answer style</legend>${[
    ['Fast', 'short answers'],
    ['Balanced', 'default'],
    ['Precise', 'takes longer'],
  ]
    .map(
      ([t, s], i) =>
        `<label><input type="radio" name="ripple-radio"${i == 1 ? ' checked' : ''}><span class="o"></span>${t}<small>${s}</small></label>`,
    )
    .join('')}</fieldset>`,
});
