UI.push({
  id: 'press-tilt',
  title: 'Press tilt',
  desc: 'The button dips towards the exact spot you press, like a soft panel.',
  html: `<button class="press-tilt">Press any edge</button>`,
  init(r) {
    const b = q(r, 'button');
    b.addEventListener('pointerdown', (e) => {
      const o = b.getBoundingClientRect(),
        x = (e.clientX - o.left) / o.width - 0.5,
        y = (e.clientY - o.top) / o.height - 0.5;
      b.classList.add('dn');
      b.style.transform = `perspective(500px) rotateX(${y * -24}deg) rotateY(${x * 20}deg) scale(.97)`;
    });
    const up = () => {
      b.classList.remove('dn');
      b.style.transform = '';
    };
    b.addEventListener('pointerup', up);
    b.addEventListener('pointerleave', up);
  },
});
