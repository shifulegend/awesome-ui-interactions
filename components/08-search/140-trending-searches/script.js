UI.push({
  id: 'trending-searches',
  title: 'Trending searches',
  desc: 'Before you type, a ranked list of what others are searching shows which topics are rising, and a tap fills the box.',
  html: `<div class="trending-searches"><input aria-label="Search" placeholder="Search" autocomplete="off"><h4>${ic('sparkle', 12, 2)} Trending now</h4><ol></ol></div>`,
  init(r) {
    const T = [
        ['monsoon trek packing list', '▲ 340%'],
        ['budget 2026 tax slabs', '▲ 120%'],
        ['best ac under 40k', '▲ 85%'],
        ['sourdough starter', '▲ 20%'],
        ['marathon training plan', '—'],
      ],
      ol = q(r, 'ol'),
      i = q(r, 'input');
    ol.innerHTML = T.map(
      ([t, c], k) =>
        `<li><button style="--k:${k}"><b>${k + 1}</b><span>${t}</span><small class="${c == '—' ? 'dn' : ''}">${c}</small></button></li>`,
    ).join('');
    qa(ol, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          i.value = q(b, 'span').textContent;
          i.focus();
        }),
    );
    i.oninput = () => {
      ol.parentElement.style.setProperty('--x', 0);
      ol.hidden = !!i.value;
      q(r, 'h4').hidden = !!i.value;
    };
  },
});
