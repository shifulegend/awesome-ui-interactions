UI.push({
  id: 'nested-submenu',
  title: 'Submenu that forgives',
  desc: 'Moving diagonally toward an open submenu doesn’t snap it shut: it waits a moment while your pointer heads that way.',
  html: `<div class="nested-submenu" role="menu"><button role="menuitem">Open</button><button role="menuitem" aria-haspopup="menu" aria-expanded="false" data-s="0">Move to ${ic('chR', 12, 2.5)}</button><button role="menuitem" aria-haspopup="menu" aria-expanded="false" data-s="1">Label as ${ic('chR', 12, 2.5)}</button><button role="menuitem">Archive</button><div class="sub" role="menu" hidden></div><small aria-live="polite"></small></div>`,
  init(r) {
    const S = [
        ['Inbox', 'Projects', 'Receipts', 'Travel'],
        ['🟥 Urgent', '🟦 Work', '🟩 Personal'],
      ],
      sub = q(r, '.sub'),
      s = q(r, 'small');
    let cur = null,
      timer,
      last = null;
    const items = qa(r, ':scope>[role=menuitem]');
    const show = (b) => {
      clearTimeout(timer);
      if (cur == b) return;
      items.forEach(
        (x) => x.hasAttribute('aria-expanded') && x.setAttribute('aria-expanded', x == b),
      );
      cur = b;
      if (!b) {
        sub.hidden = true;
        return;
      }
      sub.style.setProperty('--top', b.offsetTop - 4 + 'px');
      sub.innerHTML = S[+b.dataset.s].map((x) => `<button role="menuitem">${x}</button>`).join('');
      sub.hidden = false;
    };
    const headingToSub = (e) => {
      if (!last || sub.hidden) return false;
      const R = sub.getBoundingClientRect();
      return (
        e.clientX > last.x &&
        e.clientX < R.left + 4 &&
        Math.abs(e.clientY - last.y) < Math.abs(e.clientX - last.x) * 1.5
      );
    };
    items.forEach((b) => {
      b.onpointerenter = (e) => {
        const go = () => show(b.dataset.s ? b : null);
        if (headingToSub(e)) {
          clearTimeout(timer);
          timer = setTimeout(go, 300);
        } else go();
      };
      b.onclick = () => {
        if (b.dataset.s) {
          show(b);
          q(sub, 'button')?.focus();
        } else s.textContent = b.textContent.trim();
      };
      b.onkeydown = (e) => {
        if (e.key == 'ArrowRight' && b.dataset.s) {
          e.preventDefault();
          show(b);
          q(sub, 'button').focus();
        }
      };
    });
    r.addEventListener('pointermove', (e) => {
      last = { x: e.clientX, y: e.clientY };
    });
    sub.onpointerenter = () => clearTimeout(timer);
    sub.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        s.textContent = `${cur.textContent.trim()}: ${b.textContent}`;
        const c = cur;
        show(null);
        c.focus();
      }
    };
    sub.onkeydown = (e) => {
      const L = qa(sub, 'button'),
        i = L.indexOf(document.activeElement);
      if (e.key == 'ArrowLeft' || e.key == 'Escape') {
        const c = cur;
        show(null);
        c.focus();
      } else if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        L[(i + (e.key == 'ArrowDown' ? 1 : -1) + L.length) % L.length].focus();
      }
    };
    r.addEventListener('keydown', (e) => {
      if (!sub.contains(e.target) && (e.key == 'ArrowDown' || e.key == 'ArrowUp')) {
        e.preventDefault();
        const i = items.indexOf(document.activeElement);
        items[(i + (e.key == 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      }
    });
    outside(r, () => show(null));
  },
});
