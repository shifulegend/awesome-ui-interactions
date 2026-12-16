UI.push({
  id: 'hex-field',
  title: 'Colour code field',
  desc: 'Type a hex colour and the swatch beside it updates; short codes like f80 are expanded for you.',
  html: `<div class="hex-field"><label for="hex-field-i">Brand colour</label><div class="f"><i aria-hidden="true"></i><input id="hex-field-i" value="#0A5CFF" maxlength="7" spellcheck="false" autocomplete="off"></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      f = q(r, '.f'),
      sw = q(r, 'i');
    const up = () => {
      let v = i.value.replace(/[^0-9a-f]/gi, '').slice(0, 6);
      i.value = '#' + v;
      if (v.length == 3) v = v.replace(/./g, '$&$&');
      const ok = v.length == 6;
      f.classList.toggle('bad', !ok && v.length > 0 && document.activeElement != i);
      i.setAttribute('aria-invalid', !ok);
      if (ok) sw.style.setProperty('--c', '#' + v);
    };
    i.oninput = up;
    i.onblur = up;
    up();
  },
});
