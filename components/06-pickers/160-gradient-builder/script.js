UI.push({
  id: 'gradient-builder',
  title: 'Gradient builder',
  desc: 'Set two colour stops and an angle; the preview and the CSS line update together so you can copy the result.',
  html: `<div class="gradient-builder"><div class="pv" aria-hidden="true"></div><div class="bar"><label style="left:0%"><input type="color" value="#ff7a59" aria-label="Start colour"></label><label style="left:100%"><input type="color" value="#7a5cff" aria-label="End colour"></label></div><div class="row2"><span>Angle</span><input type="range" min="0" max="360" value="135" aria-label="Angle"><b>135°</b></div><code aria-live="polite"></code></div>`,
  init(r) {
    const w = q(r, '.gradient-builder'),
      [a, b] = qa(r, 'input[type=color]'),
      ang = q(r, 'input[type=range]'),
      o = q(r, 'b'),
      code = q(r, 'code');
    const up = () => {
      w.style.setProperty('--a', a.value);
      w.style.setProperty('--b', b.value);
      w.style.setProperty('--ang', ang.value + 'deg');
      o.textContent = ang.value + '°';
      code.textContent = `background: linear-gradient(${ang.value}deg, ${a.value}, ${b.value});`;
    };
    [a, b, ang].forEach((i) => i.addEventListener('input', up));
    up();
  },
});
