UI.push({
  id: 'burger-morph',
  title: 'Burger morph',
  desc: 'Three lines fold into a cross: the middle fades, the others meet and rotate.',
  html: `<button class="burger-morph" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>`,
  init(r) {
    const b = q(r, '.burger-morph');
    b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') != 'true');
  },
});
