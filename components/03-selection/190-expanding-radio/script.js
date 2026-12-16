UI.push({
  id: 'expanding-radio',
  title: 'Expanding radio',
  desc: 'Choosing an option opens its details underneath and folds the previous one away.',
  html: `<div class="expanding-radio" role="radiogroup" aria-label="Payment">${[
    ['UPI', 'Pay from any UPI app. Instant.'],
    ['Card', 'Visa, Mastercard and RuPay. 3-D Secure.'],
    ['Net banking', 'All major banks. You will be redirected.'],
  ]
    .map(
      ([t, d], i) =>
        `<div class="o"><label><input type="radio" name="exr" ${i == 0 ? 'checked' : ''}>${t}</label><div class="d"><div>${d}</div></div></div>`,
    )
    .join('')}</div>`,
  init(r) {},
});
