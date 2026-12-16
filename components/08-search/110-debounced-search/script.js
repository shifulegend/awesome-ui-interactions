UI.push({
  id: 'debounced-search',
  title: 'Search after a pause',
  desc: 'A thin line fills while you type and the search runs only once you pause; old results dim rather than vanish while new ones load.',
  html: `<div class="debounced-search"><div class="f"><input aria-label="Search books" placeholder="Search books" autocomplete="off"><i class="pause"></i><i class="sp" aria-hidden="true"></i></div><ul aria-live="polite"></ul><small>0 requests sent</small></div>`,
  init(r) {
    const B = [
        'The Overstory',
        'The Hobbit',
        'Thinking, Fast and Slow',
        'The Midnight Library',
        'Atomic Habits',
        'Educated',
        'The Body',
        'Project Hail Mary',
        'Circe',
        'The Dispossessed',
      ],
      f = q(r, '.f'),
      i = q(r, 'input'),
      pz = q(r, '.pause'),
      ul = q(r, 'ul'),
      s = q(r, 'small');
    let t,
      n = 0,
      req = 0;
    i.oninput = () => {
      clearTimeout(t);
      pz.classList.remove('go');
      void pz.offsetWidth;
      pz.classList.add('go');
      t = setTimeout(() => {
        const v = i.value.trim().toLowerCase(),
          id = ++req;
        n++;
        s.textContent = `${n} request${n > 1 ? 's' : ''} sent`;
        f.classList.add('busy');
        later(RM ? 100 : 450, () => {
          if (id != req) return;
          f.classList.remove('busy');
          pz.classList.remove('go');
          ul.innerHTML = v
            ? B.filter((b) => b.toLowerCase().includes(v))
                .map((b) => `<li>${b}</li>`)
                .join('') || '<li style="color:var(--mute)">No books found</li>'
            : '';
        });
      }, 350);
    };
  },
});
