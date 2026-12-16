UI.push({
  id: 'icon-picker',
  title: 'Icon picker',
  desc: 'A searchable grid of icons; matching is by name and by related words, so “trash” finds the bin.',
  html: `<div class="icon-picker"><input aria-label="Search icons" placeholder="Search icons, e.g. trash"><div class="g" role="group" aria-label="Icons"></div><footer aria-live="polite">Pick an icon</footer></div>`,
  init(r) {
    const I = [
        ['bin', 'trash delete remove'],
        ['search', 'find magnifier'],
        ['check', 'done tick'],
        ['bell', 'notification alert'],
        ['star', 'favourite'],
        ['heart', 'like love'],
        ['home', 'house'],
        ['chat', 'message comment'],
        ['folder', 'directory'],
        ['gear', 'settings cog'],
        ['user', 'person profile account'],
        ['moon', 'dark night'],
        ['sun', 'light day'],
        ['lock', 'secure private'],
        ['cloud', 'upload sync'],
        ['mic', 'voice record'],
        ['img', 'picture photo image'],
        ['pin', 'location map'],
        ['send', 'share paper plane'],
        ['book', 'read docs'],
        ['eye', 'view show'],
        ['clip', 'attach paperclip'],
        ['edit', 'pencil write'],
        ['copy', 'duplicate'],
      ].filter(([k]) => ic(k, 1, 1)),
      g = q(r, '.g'),
      inp = q(r, 'input'),
      f = q(r, 'footer');
    let sel = '';
    const draw = () => {
      const v = inp.value.trim().toLowerCase();
      const L = I.filter(([k, t]) => !v || k.includes(v) || t.includes(v));
      g.innerHTML =
        L.map(
          ([k]) =>
            `<button data-k="${k}" aria-label="${k}" aria-pressed="${k == sel}">${ic(k, 18, 2)}</button>`,
        ).join('') || '<span style="grid-column:1/-1;padding:8px">No icons match</span>';
    };
    inp.oninput = draw;
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        sel = b.dataset.k;
        f.textContent = 'Picked “' + sel + '”';
        draw();
      }
    };
    draw();
  },
});
