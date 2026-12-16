UI.push({
  id: 'coin-flip-switch',
  title: 'Coin flip switch',
  desc: 'The knob is a coin that flips over as it rolls, from a grey face to a gold one.',
  html: `<button class="coin-flip-switch" role="switch" aria-checked="false" aria-label="Rewards"><span class="c"><i>OFF</i><i>ON</i></span></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
