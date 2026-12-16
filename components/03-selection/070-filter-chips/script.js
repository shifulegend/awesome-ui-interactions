UI.push({
  id: 'filter-chips',
  title: 'Filter chips',
  desc: 'Picking a chip slides a tick in from the left and tints it, nudging its neighbours along.',
  html: `<div class="filter-chips" role="group" aria-label="Cuisine">${['Thai', 'Italian', 'Vegan', 'Under ₹300', 'Open now', 'Rated 4+'].map((t) => `<button aria-pressed="false"><span aria-hidden="true">${ic('check', 14, 2.5)}</span>${t}</button>`).join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () =>
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true')),
    );
  },
});
