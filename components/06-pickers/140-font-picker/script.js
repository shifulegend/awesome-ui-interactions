UI.push({
  id: 'font-picker',
  frame: 'tall',
  title: 'Font picker',
  desc: 'Each option is written in its own typeface, and hovering previews it on the sample text before you choose.',
  html: `<div class="font-picker"><span id="font-picker-l">Heading font</span><ul role="listbox" aria-labelledby="font-picker-l" tabindex="0"></ul><div class="pv">The quick brown fox jumps over the lazy dog</div></div>`,
  init(r) {
    const F = [
        ['System', 'system-ui'],
        ['Serif', 'Georgia,serif'],
        ['Mono', 'ui-monospace,monospace'],
        ['Rounded', 'ui-rounded,"Arial Rounded MT Bold",system-ui'],
        ['Condensed', '"Arial Narrow",sans-serif-condensed,system-ui'],
      ],
      ul = q(r, 'ul'),
      pv = q(r, '.pv');
    let sel = 0;
    ul.innerHTML = F.map(
      ([n, f], k) =>
        `<li role="option" tabindex="-1" data-k="${k}" style="font-family:${f}" aria-selected="${!k}">${n}${ic('check', 14, 3)}</li>`,
    ).join('');
    const L = qa(ul, 'li');
    const prev = (k) => {
      pv.style.fontFamily = F[k][1];
    };
    const pick = (k) => {
      sel = k;
      L.forEach((l, i) => l.setAttribute('aria-selected', i == k));
      prev(k);
    };
    L.forEach((l, k) => {
      l.onpointerenter = () => prev(k);
      l.onclick = () => pick(k);
      l.onfocus = () => prev(k);
    });
    ul.onpointerleave = () => prev(sel);
    ul.onkeydown = (e) => {
      const i = L.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        L[clamp((i < 0 ? sel : i) + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1)].focus();
      } else if (e.key == 'Enter' && i >= 0) pick(i);
    };
    pick(0);
  },
});
