UI.push({
  id: 'day-and-night-switch',
  title: 'Day and night switch',
  desc: 'The sun slides over and turns into a moon while stars come out.',
  html: `<button class="day-and-night-switch" role="switch" aria-checked="false" aria-label="Dark mode"><span class="stz">${[
    [14, 12],
    [26, 30],
    [36, 10],
    [20, 36],
  ]
    .map(([x, y]) => `<i style="left:${x}px;top:${y}px"></i>`)
    .join('')}</span><span class="cl"></span><span class="sn"></span></button>`,
  init(r) {
    const b = q(r, '.day-and-night-switch');
    b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
  },
});
