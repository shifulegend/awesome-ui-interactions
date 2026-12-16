UI.push({
  id: 'auto-width',
  title: 'Field that fits its text',
  desc: 'An inline field inside a sentence that grows and shrinks to fit exactly what you type.',
  html: `<div class="auto-width"><span>Hi, I’m</span><input aria-label="Your name" value="Priya"><span>and I build</span><input aria-label="What you build" value="tiny tools"><span class="m" aria-hidden="true"></span></div>`,
  init(r) {
    const m = q(r, '.m');
    qa(r, 'input').forEach((i) => {
      const fit = () => {
        m.textContent = i.value || i.placeholder || ' ';
        i.style.width = Math.max(m.offsetWidth + 8, 28) + 'px';
      };
      i.addEventListener('input', fit);
      later(20, fit);
    });
  },
});
