UI.push({
  id: 'word-count-time',
  title: 'Words and reading time',
  desc: 'Live counts under a text box: words, characters and roughly how long it takes to read.',
  html: `<div class="word-count-time"><textarea aria-label="Your post" aria-describedby="word-count-time-f">Small details make an interface feel cared for.</textarea><footer id="word-count-time-f" aria-live="polite"><span><b class="w">0</b> words · <b class="c">0</b> characters</span><span class="t"></span></footer></div>`,
  init(r) {
    const a = q(r, 'textarea'),
      w = q(r, '.w'),
      c = q(r, '.c'),
      t = q(r, '.t');
    const up = () => {
      const n = (a.value.trim().match(/\S+/g) || []).length;
      if (+w.textContent != n) {
        w.textContent = n;
        w.classList.remove('tick');
        void w.offsetWidth;
        w.classList.add('tick');
      }
      c.textContent = a.value.length;
      const m = n / 220;
      t.textContent = n ? (m < 1 ? 'under 1 min read' : Math.round(m) + ' min read') : '';
    };
    a.oninput = up;
    up();
  },
});
