UI.push({
  id: 'rotating-placeholder',
  title: 'Rotating placeholder',
  desc: 'The hint text cycles through example searches, sliding up one after another until you type.',
  html: `<div class="rotating-placeholder"><input aria-label="Ask anything"><div class="ph" aria-hidden="true">Try “<span style="display:inline-block"></span>”</div></div>`,
  init(r) {
    const w = q(r, '.rotating-placeholder'),
      i = q(w, 'input'),
      ph = q(w, '.ph'),
      E = ['quiet cafes nearby', 'flights to Goa', 'a recipe with spinach', 'how tides work'];
    let k = 0;
    const show = () => {
      ph.innerHTML = `<span class="in">Try “${E[k++ % E.length]}”</span>`;
    };
    show();
    const t = setInterval(() => {
      if (!w.isConnected) {
        clearInterval(t);
        return;
      }
      if (!i.value && document.activeElement != i) show();
    }, 2400);
    i.oninput = () => w.classList.toggle('typed', !!i.value);
    i.onfocus = () => (ph.style.opacity = 0.5);
    i.onblur = () => (ph.style.opacity = '');
  },
});
