UI.push({
  id: 'photo-select',
  title: 'Photo select',
  desc: 'Picked photos shrink inside their frame and fill the round tick in the corner.',
  html: `<div class="photo-select" role="group" aria-label="Photos">${Array.from({ length: 6 }, (_, i) => `<button aria-pressed="false" aria-label="Photo ${i + 1}"><b style="background:linear-gradient(${i * 60}deg,hsl(${i * 55} 70% 60%),hsl(${i * 55 + 40} 70% 75%))"></b><i>${ic('check', 12, 3)}</i></button>`).join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () =>
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true')),
    );
  },
});
