UI.push({
  id: 'size-picker',
  title: 'Size picker',
  desc: 'Sold-out sizes stay visible but crossed through; tapping one says so and offers to notify you instead of doing nothing.',
  html: `<div class="size-picker"><span id="size-picker-l">Size</span><div class="g" role="radiogroup" aria-labelledby="size-picker-l">${['XS', 'S', 'M', 'L', 'XL'].map((s) => `<button role="radio" aria-checked="false" ${s == 'S' || s == 'XL' ? 'aria-disabled="true"' : ''} aria-label="${s}${s == 'S' || s == 'XL' ? ', sold out' : ''}">${s}</button>`).join('')}</div><small aria-live="polite">Pick a size</small></div>`,
  init(r) {
    const bs = qa(r, '.g button'),
      s = q(r, 'small');
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          if (b.getAttribute('aria-disabled') == 'true') {
            b.classList.remove('shake');
            void b.offsetWidth;
            b.classList.add('shake');
            s.innerHTML = `${b.textContent} is sold out. <a href="#" style="color:var(--blue)">Email me when it’s back</a>`;
            q(s, 'a').onclick = (e) => {
              e.preventDefault();
              s.textContent = `We’ll email you when ${b.textContent} is back`;
            };
            return;
          }
          bs.forEach((x) => x.setAttribute('aria-checked', x == b));
          s.textContent = `Size ${b.textContent} selected`;
        }),
    );
  },
});
