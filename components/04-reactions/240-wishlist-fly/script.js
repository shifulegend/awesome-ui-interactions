UI.push({
  id: 'wishlist-fly',
  title: 'Fly to wishlist',
  desc: 'Hearting an item sends a small heart arcing up to the wishlist icon, which bumps its count.',
  html: `<div class="wishlist-fly"><header><span class="cnt" aria-label="Wishlist">${ic('star', 18, 2)}<b aria-live="polite">0</b></span></header><div class="item">Linen shirt<button aria-pressed="false" aria-label="Add to wishlist"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.3-9-8.5C1.6 8.3 3.6 5 7 5c2 0 3.3 1 4.3 2.4h1.4C13.7 6 15 5 17 5c3.4 0 5.4 3.3 4 6.5-2 4.2-9 8.5-9 8.5z"/></svg></button></div></div>`,
  init(r) {
    const w = q(r, '.wishlist-fly'),
      b = q(w, '.item button'),
      c = q(w, '.cnt'),
      n = q(c, 'b');
    let cnt = 0;
    const bump = (d) => {
      cnt += d;
      n.textContent = cnt;
      n.classList.toggle('has', cnt > 0);
      c.classList.remove('bump');
      void c.offsetWidth;
      c.classList.add('bump');
    };
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Remove from wishlist' : 'Add to wishlist');
      if (!on) {
        bump(-1);
        return;
      }
      const W = w.getBoundingClientRect(),
        B = b.getBoundingClientRect(),
        C = c.getBoundingClientRect();
      const h = document.createElement('span');
      h.className = 'h';
      h.innerHTML = q(b, 'svg').outerHTML;
      h.style.left = B.left - W.left + 8 + 'px';
      h.style.top = B.top - W.top + 8 + 'px';
      q(h, 'svg').style.fill = 'currentColor';
      w.append(h);
      const dx = C.left - B.left + 2,
        dy = C.top - B.top;
      if (RM || !h.animate) {
        h.remove();
        bump(1);
        return;
      }
      h.animate(
        [
          { transform: 'translate(0,0) scale(1)' },
          { transform: `translate(${dx * 0.5}px,${dy - 40}px) scale(1.3)` },
          { transform: `translate(${dx}px,${dy}px) scale(.5)`, opacity: 0.6 },
        ],
        { duration: 650, easing: 'ease-in-out' },
      ).onfinish = () => {
        h.remove();
        bump(1);
      };
    };
  },
});
