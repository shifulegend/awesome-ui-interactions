UI.push({
  id: 'success-morph',
  title: 'Success morph',
  desc: 'The form folds away and a green circle draws its tick in its place.',
  html: `<div class="success-morph"><form><input type="email" placeholder="Email for updates" aria-label="Email for updates" required><button class="btn">Subscribe</button></form><div class="ok" role="status"><span>${ic('check', 28, 3)}</span>You are subscribed<button>Undo</button></div></div>`,
  init(r) {
    const w = q(r, '.success-morph'),
      f = q(r, 'form');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!f.checkValidity()) {
        f.reportValidity && f.reportValidity();
        return;
      }
      w.classList.add('dn');
    });
    q(r, '.ok button').onclick = () => {
      w.classList.remove('dn');
      f.reset();
    };
  },
});
