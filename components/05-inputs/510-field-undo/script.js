UI.push({
  id: 'field-undo',
  title: 'Revert one field',
  desc: 'Changing a saved value shows a Revert button inside that field, which puts the original back.',
  html: `<div class="field-undo"><label for="field-undo-i">Shipping address</label><div class="f"><input id="field-undo-i" value="12 Lake Road, Pune" autocomplete="off"><button tabindex="-1">${ic('refresh', 12, 2.5)} Revert</button></div><small aria-live="polite"></small></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(f, 'input'),
      b = q(f, 'button'),
      s = q(r, 'small'),
      orig = i.value;
    i.oninput = () => {
      const ch = i.value != orig;
      f.classList.toggle('ch', ch);
      b.tabIndex = ch ? 0 : -1;
      s.textContent = ch ? 'Was: ' + orig : '';
    };
    b.onclick = () => {
      i.value = orig;
      i.oninput();
      s.textContent = 'Reverted';
      i.focus();
    };
  },
});
