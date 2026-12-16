UI.push({
  id: 'card-number',
  title: 'Card number field',
  desc: 'Groups the digits in fours as you type and recognises the card type from the first digits. A demo only: nothing is stored or sent.',
  html: `<div class="card-number"><label for="card-number-i">Card number (demo)</label><div class="f"><input id="card-number-i" inputmode="numeric" autocomplete="off" placeholder="1234 5678 9012 3456"><span class="b" aria-live="polite">CARD</span></div><small>Try a number starting with 4, 5 or 6</small></div>`,
  init(r) {
    const i = q(r, 'input'),
      b = q(r, '.b'),
      T = [
        [/^4/, 'VISA', '#1a1f71'],
        [/^5[1-5]/, 'MC', '#eb001b'],
        [/^6/, 'RuPay', '#097a44'],
        [/^3[47]/, 'AMEX', '#2e77bb'],
      ];
    i.oninput = () => {
      const d = i.value.replace(/\D/g, '').slice(0, 16);
      i.value = d.replace(/(\d{4})(?=\d)/g, '$1 ');
      const t = T.find(([re]) => re.test(d));
      const was = b.textContent;
      b.textContent = t ? t[1] : 'CARD';
      b.style.background = t ? t[2] : '';
      if (was != b.textContent) {
        b.classList.add('hit');
        later(250, () => b.classList.remove('hit'));
      }
    };
  },
});
