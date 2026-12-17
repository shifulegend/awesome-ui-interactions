UI.push({
  id: 'star-with-count',
  title: 'Star with count',
  desc: 'Starring spins the star gold and the number beside it slides to the new total.',
  html: `<div class="star-with-count-box"><div class="star-with-count"><button aria-pressed="false">${ic('star', 16)}Star</button><span aria-live="polite"><b>1,283</b></span></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'span');
    let n = 1283;
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      n += on ? 1 : -1;
      b.lastChild.textContent = on ? 'Starred' : 'Star';
      s.style.setProperty('--dy', on ? '100%' : '-100%');
      s.innerHTML = `<b>${n.toLocaleString('en')}</b>`;
    };
  },
});
