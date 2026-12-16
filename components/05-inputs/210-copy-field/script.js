UI.push({
  id: 'copy-field',
  title: 'Copy field',
  desc: 'A read-only link with a copy button; copying highlights the text and the button rolls over to Copied.',
  html: `<div class="copy-field"><label for="copy-field-i">Invite link</label><div class="f"><input id="copy-field-i" readonly value="https://example.com/join/k7Qp2x"><button><span>Copy</span><span aria-hidden="true">Copied</span></button></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      b = q(r, 'button');
    let t;
    i.onfocus = () => i.select();
    b.onclick = () => {
      i.select();
      navigator.clipboard?.writeText(i.value).catch(() => {});
      b.classList.add('ok');
      b.setAttribute('aria-label', 'Copied');
      clearTimeout(t);
      t = later(1600, () => {
        b.classList.remove('ok');
        b.removeAttribute('aria-label');
      });
    };
  },
});
