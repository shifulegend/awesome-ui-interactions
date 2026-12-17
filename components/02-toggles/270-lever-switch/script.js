UI.push({
  id: 'lever-switch',
  title: 'Lever switch',
  desc: 'A metal lever with a ball on the end that throws up or down with a springy overshoot.',
  html: `<div class="lever-switch-box"><div class="lever-switch"><button role="switch" aria-checked="false" aria-label="Main power"><span class="arm"></span></button><b aria-live="polite">Power off</b></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'b');
    b.onclick = () => {
      const on = b.getAttribute('aria-checked') != 'true';
      b.setAttribute('aria-checked', on);
      s.textContent = on ? 'Power on' : 'Power off';
    };
  },
});
