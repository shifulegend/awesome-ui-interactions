UI.push({
  id: 'aspect-picker',
  title: 'Aspect ratio picker',
  desc: 'Each choice draws its own shape, and the frame above reshapes smoothly to the one you pick.',
  html: `<div class="aspect-picker"><div class="st"><div class="fr" style="--r:1;--h:120px" aria-hidden="true"></div></div><div class="c" role="radiogroup" aria-label="Aspect ratio">${[
    ['1:1', '1', '120px'],
    ['4:5', '4/5', '130px'],
    ['16:9', '16/9', '100px'],
    ['9:16', '9/16', '135px'],
    ['3:2', '3/2', '110px'],
  ]
    .map(
      ([n, v, h], k) =>
        `<button role="radio" aria-checked="${!k}" data-r="${v}" data-h="${h}"><i style="--r:${v}"></i>${n}</button>`,
    )
    .join('')}</div></div>`,
  init(r) {
    const fr = q(r, '.fr'),
      bs = qa(r, '.c button');
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          bs.forEach((x) => x.setAttribute('aria-checked', x == b));
          fr.style.setProperty('--r', b.dataset.r);
          fr.style.setProperty('--h', b.dataset.h);
        }),
    );
  },
});
