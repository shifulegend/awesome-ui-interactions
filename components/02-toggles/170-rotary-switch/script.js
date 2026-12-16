UI.push({
  id: 'rotary-switch',
  title: 'Rotary switch',
  desc: 'A round dial that clicks a quarter turn between two labelled positions.',
  html: `<div class="rotary-switch"><b class="of on">OFF</b><button role="switch" aria-checked="false" aria-label="Oven"></button><b class="o">ON</b></div>`,
  init(r) {
    const b = q(r, 'button'),
      o = q(r, '.o'),
      f = q(r, '.of');
    b.onclick = () => {
      const on = b.getAttribute('aria-checked') != 'true';
      b.setAttribute('aria-checked', on);
      o.classList.toggle('on', on);
      f.classList.toggle('on', !on);
    };
  },
});
