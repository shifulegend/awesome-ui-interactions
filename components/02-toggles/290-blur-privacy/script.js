UI.push({
  id: 'blur-privacy',
  title: 'Privacy blur',
  desc: 'A privacy switch blurs every amount on the card so you can show your screen safely.',
  html: `<div class="blur-privacy"><header><span>Balances</span><button aria-pressed="false">${ic('eye', 14, 2)}<span>Hide</span></button></header><dl><dt>Savings</dt><dd>₹4,82,300</dd><dt>Current</dt><dd>₹61,045</dd><dt>Card due</dt><dd>₹12,980</dd></dl></div>`,
  init(r) {
    const w = q(r, '.blur-privacy'),
      b = q(w, 'button'),
      s = q(b, 'span');
    b.onclick = () => {
      const p = !w.classList.contains('priv');
      w.classList.toggle('priv', p);
      b.setAttribute('aria-pressed', p);
      s.textContent = p ? 'Show' : 'Hide';
    };
  },
});
