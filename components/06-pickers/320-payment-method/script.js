UI.push({
  id: 'payment-method',
  title: 'Payment method list',
  desc: 'Saved methods as tappable rows with a brand chip; a card that expires soon says so before you pick it.',
  html: `<div class="payment-method" role="radiogroup" aria-label="Pay with">${[
    ['UPI', '#5f259f', 'UPI', 'asha@okbank', ''],
    ['VISA', '#1a1f71', 'Visa ending 4242', 'Expires 08/28', ''],
    ['MC', '#eb001b', 'Mastercard ending 1881', 'Expires next month', 'warn'],
  ]
    .map(
      ([l, b, n, s, w], k) =>
        `<button role="radio" aria-checked="${!k}"><i class="logo" style="--b:${b}" aria-hidden="true">${l}</i><span>${n}<small class="${w}">${s}</small></span><i class="r" aria-hidden="true"></i></button>`,
    )
    .join('')}</div>`,
  init(r) {
    const bs = qa(r, 'button');
    bs.forEach(
      (b) => (b.onclick = () => bs.forEach((x) => x.setAttribute('aria-checked', x == b))),
    );
  },
});
