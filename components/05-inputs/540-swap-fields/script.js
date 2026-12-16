UI.push({
  id: 'swap-fields',
  title: 'Swap from and to',
  desc: 'The round button between two fields swaps their values, spinning as the two texts pass each other.',
  html: `<div class="swap-fields"><label>From<input value="Mumbai" autocomplete="off"></label><label>To<input value="Bengaluru" autocomplete="off"></label><button aria-label="Swap from and to">${'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg>'}</button></div>`,
  init(r) {
    const [a, b] = qa(r, 'input'),
      btn = q(r, 'button');
    btn.onclick = () => {
      [a.value, b.value] = [b.value, a.value];
      btn.classList.toggle('r');
      [a, b].forEach((i) => {
        i.classList.remove('mv');
        void i.offsetWidth;
        i.classList.add('mv');
      });
    };
  },
});
