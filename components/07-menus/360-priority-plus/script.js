UI.push({
  id: 'priority-plus',
  title: 'Links that tuck into More',
  desc: 'When the bar gets narrow, links from the end move into a More menu instead of wrapping; drag the slider to squeeze it.',
  html: `<div class="priority-plus"><nav aria-label="Sections" style="--w:300px">${['Home', 'Explore', 'Library', 'Events', 'Shop', 'Help'].map((x) => `<a href="#">${x}</a>`).join('')}<button class="more" aria-haspopup="true" aria-expanded="false" hidden>More</button><div class="dd" hidden></div></nav><label>Width<input type="range" min="150" max="300" value="300" aria-label="Bar width"></label></div>`,
  init(r) {
    const nav = q(r, 'nav'),
      A = qa(nav, ':scope>a'),
      more = q(r, '.more'),
      dd = q(r, '.dd'),
      sl = q(r, 'input');
    const W = (a) => a.offsetWidth || a.textContent.length * 7.5 + 20;
    const fit = () => {
      const w = +sl.value;
      nav.style.setProperty('--w', w + 'px');
      A.forEach((a) => (a.hidden = false));
      let used = 8 + 60,
        hid = [];
      A.forEach((a) => {
        used += W(a) + 2;
        if (used > w) hid.push(a);
      });
      if (hid.length == 0) {
        used = 8;
        A.forEach((a) => (used += W(a) + 2));
      }
      hid.forEach((a) => (a.hidden = true));
      more.hidden = !hid.length;
      more.textContent = `More (${hid.length})`;
      dd.innerHTML = hid.map((a) => `<a href="#">${a.textContent}</a>`).join('');
      if (!hid.length) {
        dd.hidden = true;
        more.setAttribute('aria-expanded', 'false');
      }
    };
    sl.oninput = fit;
    more.onclick = () => {
      dd.hidden = !dd.hidden;
      more.setAttribute('aria-expanded', !dd.hidden);
    };
    r.addEventListener('click', (e) => {
      if (e.target.closest('a')) e.preventDefault();
    });
    outside(r, () => {
      dd.hidden = true;
      more.setAttribute('aria-expanded', 'false');
    });
    later(30, fit);
  },
});
