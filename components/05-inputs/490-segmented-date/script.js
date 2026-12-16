UI.push({
  id: 'segmented-date',
  title: 'Day, month, year boxes',
  desc: 'Three small boxes that hop to the next one as each fills and step back on Backspace; arrows nudge the value.',
  html: `<fieldset class="segmented-date" style="border:0;padding:0;margin:0"><legend>Start date</legend><div class="f"><input aria-label="Day" placeholder="DD" maxlength="2" inputmode="numeric" style="--w:2" data-max="31"><span aria-hidden="true">/</span><input aria-label="Month" placeholder="MM" maxlength="2" inputmode="numeric" style="--w:2" data-max="12"><span aria-hidden="true">/</span><input aria-label="Year" placeholder="YYYY" maxlength="4" inputmode="numeric" style="--w:4" data-max="2100"></div></fieldset>`,
  init(r) {
    const is = qa(r, 'input');
    is.forEach((i, k) => {
      i.oninput = () => {
        i.value = i.value.replace(/\D/g, '');
        const L = +i.maxLength;
        if (k < 2 && i.value.length == 1 && +i.value > +i.dataset.max / 10) i.value = '0' + i.value;
        if (i.value.length >= L && is[k + 1]) {
          is[k + 1].focus();
          is[k + 1].select?.();
        }
      };
      i.onkeydown = (e) => {
        if (e.key == 'Backspace' && !i.value && is[k - 1]) {
          e.preventDefault();
          is[k - 1].focus();
        } else if (e.key == 'ArrowUp' || e.key == 'ArrowDown') {
          e.preventDefault();
          const max = +i.dataset.max,
            min = k == 2 ? 1900 : 1;
          let v =
            (+i.value || (k == 2 ? new Date().getFullYear() : 0)) + (e.key == 'ArrowUp' ? 1 : -1);
          if (v > max) v = min;
          if (v < min) v = max;
          i.value = String(v).padStart(+i.maxLength, '0');
        }
      };
    });
  },
});
