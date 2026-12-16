UI.push({
  id: 'helper-slide',
  title: 'Sliding error text',
  desc: 'Instead of shaking, the field opens a line of error text underneath it, pushing the form down gently.',
  html: `<div class="helper-slide"><label for="helper-slide-i">Postcode</label><input id="helper-slide-i" inputmode="numeric" aria-describedby="helper-slide-e" autocomplete="off"><div class="h"><p id="helper-slide-e" aria-live="polite"></p></div></div>`,
  init(r) {
    const w = q(r, '.helper-slide'),
      i = q(w, 'input'),
      e = q(w, 'p');
    const chk = () => {
      const bad = i.value && !/^\d{6}$/.test(i.value);
      w.classList.toggle('bad', !!bad);
      i.setAttribute('aria-invalid', !!bad);
      e.textContent = bad ? 'A PIN code has 6 digits, like 560001' : '';
    };
    i.onblur = chk;
    i.oninput = () => {
      if (w.classList.contains('bad')) chk();
    };
    i.onkeydown = (ev) => {
      if (ev.key == 'Enter') chk();
    };
  },
});
