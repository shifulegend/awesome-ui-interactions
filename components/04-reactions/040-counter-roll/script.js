UI.push({
  id: 'counter-roll',
  title: 'Counter roll',
  desc: 'Each digit of the like count rolls to its new number.',
  html: `<button class="counter-roll" aria-pressed="false" aria-label="Like, 129 likes"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.6s-7.6-4.6-9.4-9.3C1.2 7.7 3.3 4.2 6.8 4.2c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.2 7.1-1.8 4.7-9.4 9.3-9.4 9.3z"/></svg><span class="n"></span></button>`,
  init(r) {
    const b = q(r, '.counter-roll'),
      n = q(r, '.n');
    let c = 129;
    const col = `<span class="d">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<span>${d}</span>`).join('')}</span>`;
    const draw = () => {
      const s = String(c);
      while (n.children.length < s.length) n.insertAdjacentHTML('afterbegin', col);
      while (n.children.length > s.length) n.firstChild.remove();
      [...s].forEach((d, i) => (n.children[i].style.translate = `0 ${-d * 24}px`));
      b.setAttribute('aria-label', `Like, ${c} likes`);
    };
    draw();
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      c += on ? 1 : -1;
      draw();
    };
  },
});
