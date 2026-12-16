UI.push({
  id: 'add-to-cart-fly',
  title: 'Add to cart fly',
  desc: 'A dot arcs from the button into the cart, and the cart bounces as its count goes up.',
  html: `<div class="add-to-cart-fly"><button class="btn">${ic('plus', 18, 2.4)} Add to cart</button><div class="cart" aria-live="polite">${ic('folder', 24)}<b>0</b></div></div>`,
  init(r) {
    const b = q(r, '.btn'),
      c = q(r, '.cart'),
      n = q(c, 'b');
    let k = 0;
    const land = () => {
      n.textContent = ++k;
      replay(c, 'bump');
    };
    b.onclick = () => {
      if (RM) {
        land();
        return;
      }
      const a = b.getBoundingClientRect(),
        z = c.getBoundingClientRect(),
        d = document.createElement('i');
      d.className = 'dot';
      d.style.left = a.left + a.width / 2 - 8 + 'px';
      d.style.top = a.top + a.height / 2 - 8 + 'px';
      r.append(d);
      const dx = z.left + z.width / 2 - (a.left + a.width / 2),
        dy = z.top + z.height / 2 - (a.top + a.height / 2);
      if (!d.animate) {
        d.remove();
        land();
        return;
      }
      const an = d.animate(
        [
          { transform: 'translate(0,0) scale(1)' },
          { transform: `translate(${dx * 0.5}px,${dy - 70}px) scale(1.2)`, offset: 0.5 },
          { transform: `translate(${dx}px,${dy}px) scale(.5)` },
        ],
        { duration: 600, easing: 'cubic-bezier(.3,.6,.4,1)' },
      );
      an.onfinish = () => {
        d.remove();
        land();
      };
    };
  },
});
