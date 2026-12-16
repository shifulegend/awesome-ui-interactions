UI.push({
  id: 'theme-reveal',
  title: 'Theme reveal',
  desc: 'Switching theme spreads the new colours out in a circle from the button you pressed.',
  html: `<div class="theme-reveal"><div class="pg"><i></i><i></i><i></i><i style="width:70%"></i></div><div class="pg dk" aria-hidden="true"><i></i><i></i><i></i><i style="width:70%"></i></div><button aria-pressed="false" aria-label="Dark theme">${ic('moon', 16, 2)}</button></div>`,
  init(r) {
    const w = q(r, '.theme-reveal'),
      b = q(w, 'button');
    b.onclick = () => {
      const d = !w.classList.contains('dark');
      w.classList.toggle('dark', d);
      b.setAttribute('aria-pressed', d);
      b.innerHTML = ic(d ? 'sun' : 'moon', 16, 2);
    };
  },
});
