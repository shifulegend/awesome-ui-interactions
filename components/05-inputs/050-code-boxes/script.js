UI.push({
  id: 'code-boxes',
  title: 'Code boxes',
  desc: 'Each digit jumps to the next box; paste fills all five; backspace walks back.',
  html: `<div class="col"><div class="code-boxes" role="group" aria-label="Five digit code">${[1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i}" autocomplete="off">`).join('')}</div><p class="hint" style="position:static">Type or paste 4 2 0 1 7</p></div>`,
  init(r) {
    const w = q(r, '.code-boxes'),
      is = qa(r, 'input'),
      h = q(r, '.hint');
    const chk = () => {
      const v = is.map((i) => i.value).join('');
      w.classList.toggle('ok', v.length == 5);
      if (v.length == 5) {
        h.textContent = 'Code accepted';
        is[4].blur();
      } else h.textContent = 'Type or paste 4 2 0 1 7';
    };
    is.forEach((i, k) => {
      i.addEventListener('input', () => {
        i.value = i.value.replace(/\D/g, '').slice(-1);
        i.classList.toggle('f', !!i.value);
        if (i.value && k < 4) is[k + 1].focus();
        chk();
      });
      i.addEventListener('keydown', (e) => {
        if (e.key == 'Backspace' && !i.value && k > 0) {
          is[k - 1].value = '';
          is[k - 1].classList.remove('f');
          is[k - 1].focus();
          e.preventDefault();
          chk();
        }
        if (e.key == 'ArrowLeft' && k > 0) is[k - 1].focus();
        if (e.key == 'ArrowRight' && k < 4) is[k + 1].focus();
      });
      i.addEventListener('paste', (e) => {
        const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 5);
        if (!d) return;
        e.preventDefault();
        [...d].forEach((c, j) => {
          if (is[j]) {
            is[j].value = c;
            is[j].classList.add('f');
          }
        });
        is[Math.min(d.length, 4)].focus();
        chk();
      });
      i.addEventListener('focus', () => i.select());
    });
  },
});
