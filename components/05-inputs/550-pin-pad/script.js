UI.push({
  id: 'pin-pad',
  title: 'PIN pad',
  desc: 'An on-screen keypad fills four dots; a wrong code shakes them red, the right one (2580 here) turns them green.',
  html: `<div class="pin-pad"><span aria-live="polite">Enter app PIN (demo: 2580)</span><div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="keys" role="group" aria-label="Keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k) => (k ? `<button data-k="${k}" aria-label="${k == '⌫' ? 'Delete' : k}">${k}</button>` : '<span></span>')).join('')}</div></div>`,
  init(r) {
    const d = q(r, '.dots'),
      ds = qa(d, 'i'),
      s = q(r, 'span');
    let v = '';
    const draw = () => ds.forEach((x, k) => x.classList.toggle('on', k < v.length));
    const press = (k) => {
      if (d.classList.contains('ok')) return;
      if (k == '⌫') {
        v = v.slice(0, -1);
        draw();
        return;
      }
      if (v.length >= 4) return;
      v += k;
      draw();
      if (v.length == 4) {
        if (v == '2580') {
          d.classList.add('ok');
          s.textContent = 'Unlocked';
          later(1500, () => {
            d.classList.remove('ok');
            v = '';
            draw();
            s.textContent = 'Enter app PIN (demo: 2580)';
          });
        } else {
          d.classList.add('bad');
          s.textContent = 'Wrong PIN, try again';
          later(450, () => {
            d.classList.remove('bad');
            v = '';
            draw();
          });
        }
      }
    };
    qa(r, '.keys button').forEach((b) => (b.onclick = () => press(b.dataset.k)));
    r.addEventListener('keydown', (e) => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key == 'Backspace') press('⌫');
    });
  },
});
