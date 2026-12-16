UI.push({
  id: 'send-and-land',
  title: 'Send and land',
  desc: 'Your text lifts out of the box and flies into place as a new bubble.',
  html: `<div class="cw send-and-land"><div class="ms" aria-live="polite"><div class="bu ai">Hi! What should we plan today?</div></div><form class="cp"><input type="text" value="Book a table for Friday" aria-label="Message"><button class="sd" aria-label="Send">${ic('send', 17)}</button></form></div>`,
  init(r) {
    const f = q(r, 'form'),
      i = q(r, 'input'),
      ms = q(r, '.ms'),
      sd = q(r, '.sd');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = i.value.trim();
      if (!t) return;
      replay(sd, 'go');
      const a = i.getBoundingClientRect();
      const b = document.createElement('div');
      b.className = 'bu me';
      b.textContent = t;
      ms.append(b);
      while (ms.children.length > 4) ms.firstChild.remove();
      i.value = '';
      if (RM || !b.animate) return;
      const z = b.getBoundingClientRect();
      b.style.visibility = 'hidden';
      const g = document.createElement('div');
      g.className = 'bu me gh';
      g.textContent = t;
      g.style.cssText = `left:${z.left}px;top:${z.top}px;width:${z.width}px`;
      document.body.append(g);
      const an = g.animate(
        [
          {
            transform: `translate(${a.left - z.left + 4}px,${a.top - z.top + 2}px)`,
            background: 'transparent',
            color: getComputedStyle(i).color,
          },
          { transform: 'translate(0,0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
      const end = () => {
        g.remove();
        b.style.visibility = '';
      };
      an.onfinish = end;
      later(700, end);
    });
    i.addEventListener('focus', () => {
      if (!i.value) i.value = 'Sounds good, thanks';
    });
  },
});
