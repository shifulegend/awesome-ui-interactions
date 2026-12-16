UI.push({
  id: 'button-dots',
  title: 'Button dots',
  desc: 'While saving, the label gives way to three hopping dots, then says Saved.',
  html: `<button class="button-dots"><span class="t">Save changes</span><span class="d" aria-label="Saving"><i></i><i></i><i></i></span></button>`,
  init(r) {
    const b = q(r, '.button-dots'),
      t = q(b, '.t');
    b.onclick = () => {
      if (b.classList.contains('busy')) return;
      b.classList.add('busy');
      b.setAttribute('aria-busy', 'true');
      later(1400, () => {
        b.classList.remove('busy');
        b.removeAttribute('aria-busy');
        b.classList.add('ok');
        t.textContent = 'Saved';
        later(1500, () => {
          b.classList.remove('ok');
          t.textContent = 'Save changes';
        });
      });
    };
  },
});
