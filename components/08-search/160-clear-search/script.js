UI.push({
  id: 'clear-search',
  title: 'Clear button that spins in',
  desc: 'The clear button only appears once there’s text, spinning in; pressing it wipes the text away and puts the cursor back. Escape clears too.',
  html: `<div class="clear-search"><div class="f">${ic('search', 16, 2)}<input type="search" aria-label="Search" placeholder="Search" value="wireless earbuds" autocomplete="off"><button class="x" aria-label="Clear search" tabindex="-1">${ic('x', 12, 3)}</button></div></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(r, 'input'),
      x = q(r, '.x');
    const up = () => {
      f.classList.toggle('has', !!i.value);
      x.tabIndex = i.value ? 0 : -1;
    };
    const clr = () => {
      i.classList.remove('wipe');
      void i.offsetWidth;
      i.classList.add('wipe');
      later(RM ? 0 : 120, () => {
        i.value = '';
        up();
        i.focus();
      });
    };
    i.oninput = up;
    x.onclick = clr;
    i.onkeydown = (e) => {
      if (e.key == 'Escape' && i.value) {
        e.preventDefault();
        clr();
      }
    };
    up();
  },
});
