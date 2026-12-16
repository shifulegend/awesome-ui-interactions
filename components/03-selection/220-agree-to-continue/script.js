UI.push({
  id: 'agree-to-continue',
  title: 'Agree to continue',
  desc: 'The button stays greyed out until the box is ticked, then wakes up with a little pop.',
  html: `<div class="agree-to-continue"><label><input type="checkbox">I have read the house rules and will leave the flat as I found it.</label><button class="btn" disabled>Continue</button></div>`,
  init(r) {
    const c = q(r, 'input'),
      b = q(r, 'button');
    c.onchange = () => (b.disabled = !c.checked);
    b.onclick = () => {
      b.textContent = 'Thanks!';
    };
  },
});
