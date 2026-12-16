UI.push({
  id: 'refuse-shake',
  title: 'Refuse with a reason',
  desc: 'Clicking a button that is not ready shakes it and says what is missing.',
  html: `<div class="refuse-shake"><label><input type="checkbox"> I have read the summary</label><button aria-disabled="true">Publish</button><p aria-live="polite">Tick the box first</p></div>`,
  init(r) {
    const b = q(r, 'button'),
      c = q(r, 'input'),
      p = q(r, 'p');
    c.onchange = () => {
      b.classList.toggle('ready', c.checked);
      b.setAttribute('aria-disabled', !c.checked);
      p.classList.remove('on');
      b.textContent = 'Publish';
    };
    b.onclick = () => {
      if (!c.checked) {
        replay(b, 'no');
        p.classList.add('on');
        return;
      }
      b.textContent = 'Published';
    };
  },
});
