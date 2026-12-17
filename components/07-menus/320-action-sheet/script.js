UI.push({
  id: 'action-sheet',
  frame: 'tall',
  title: 'Action sheet',
  desc: 'The phone-style menu that rises from the bottom, with the destructive choice in red and Cancel set apart; tapping outside also cancels.',
  html: `<div class="action-sheet"><output aria-live="polite"></output><button class="t" aria-haspopup="dialog">Photo options</button><div class="dim"></div><div class="sh" role="dialog" aria-label="Photo options" aria-modal="true"><div class="g"><p>This photo is shared with 3 people</p><button>Save to device</button><button>Copy link</button><button class="d">Delete photo</button></div><div class="g"><button class="c">Cancel</button></div></div></div>`,
  init(r) {
    const w = q(r, '.action-sheet'),
      t = q(r, '.t'),
      o = q(r, 'output'),
      sh = q(r, '.sh'),
      B = qa(sh, 'button');
    B.forEach((b) => (b.tabIndex = -1));
    const open = (x) => {
      w.classList.toggle('open', x);
      B.forEach((b) => (b.tabIndex = x ? 0 : -1));
      if (x) later(50, () => B[0].focus());
      else t.focus();
    };
    t.onclick = () => open(true);
    q(r, '.dim').onclick = () => open(false);
    B.forEach(
      (b) =>
        (b.onclick = () => {
          o.textContent = b.classList.contains('c') ? 'Cancelled' : b.textContent;
          open(false);
        }),
    );
    sh.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') open(false);
    });
  },
});
