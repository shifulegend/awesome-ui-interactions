UI.push({
  id: 'size-chips',
  title: 'Size chips',
  desc: 'Pick a size; sold-out sizes are hatched and say so when you hover them.',
  html: `<div class="size-chips"><div role="radiogroup" aria-label="Size">${['XS', 'S', 'M', 'L', 'XL'].map((s) => `<label title="${s == 'XS' || s == 'XL' ? 'Sold out' : ''}"><input type="radio" name="size-chips" ${s == 'XS' || s == 'XL' ? 'disabled' : ''} ${s == 'M' ? 'checked' : ''} aria-label="${s}${s == 'XS' || s == 'XL' ? ', sold out' : ''}">${s}</label>`).join('')}</div><small aria-live="polite">Size M selected</small></div>`,
  init(r) {
    const s = q(r, 'small');
    qa(r, 'input').forEach(
      (i) => (i.onchange = () => (s.textContent = `Size ${i.parentNode.textContent} selected`)),
    );
    qa(r, 'label').forEach(
      (l) =>
        (l.onpointerenter = () => {
          if (l.title) s.textContent = l.textContent + ' is sold out';
        }),
    );
  },
});
