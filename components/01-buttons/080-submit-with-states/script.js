UI.push({
  id: 'submit-with-states',
  title: 'Submit with states',
  desc: 'Label, then spinner, then a green tick, all inside one button.',
  html: `<button class="submit-with-states"><span class="t">Save changes</span><span class="sp"></span><span class="ok">${ic('check', 18, 3)}Saved</span></button>`,
  init(r) {
    const b = q(r, '.submit-with-states');
    let busy = 0;
    b.onclick = () => {
      if (busy) return;
      busy = 1;
      b.classList.add('ld');
      b.setAttribute('aria-busy', 'true');
      later(1200, () => {
        b.classList.replace('ld', 'dn');
        b.removeAttribute('aria-busy');
        later(1500, () => {
          b.classList.remove('dn');
          busy = 0;
        });
      });
    };
  },
});
