UI.push({
  id: 'people-picker',
  title: 'People picker',
  desc: 'Type a name to see matching teammates with their avatars; picked people become chips and drop out of the suggestions.',
  html: `<div class="people-picker"><label for="people-picker-i">Share with</label><div class="box"><input id="people-picker-i" placeholder="Add people" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list"></div><ul role="listbox"></ul></div>`,
  init(r) {
    const P = [
        ['Asha Rao', 'Design', 20],
        ['Dev Mehta', 'Engineering', 200],
        ['Lina Park', 'Marketing', 320],
        ['Omar Haddad', 'Engineering', 140],
        ['Priya Nair', 'Product', 260],
        ['Sam Lee', 'Support', 40],
      ],
      box = q(r, '.box'),
      i = q(r, 'input'),
      ul = q(r, 'ul');
    const on = new Set();
    let L = [],
      a = 0;
    const ini = (n) =>
      n
        .split(' ')
        .map((x) => x[0])
        .join('');
    const list = () => {
      const v = i.value.trim().toLowerCase();
      L = v ? P.filter((p) => !on.has(p[0]) && p[0].toLowerCase().includes(v)) : [];
      a = 0;
      ul.innerHTML = L.map(
        (p, k) =>
          `<li role="option" data-k="${k}" class="${k == a ? 'a' : ''}"><span class="av" style="--h:${p[2]}">${ini(p[0])}</span>${p[0]}<small>${p[1]}</small></li>`,
      ).join('');
      i.setAttribute('aria-expanded', !!L.length);
    };
    const add = (p) => {
      on.add(p[0]);
      const c = document.createElement('span');
      c.className = 'ch';
      c.innerHTML = `<span class="av" style="--h:${p[2]}">${ini(p[0])}</span>${p[0]}<button aria-label="Remove ${p[0]}">${ic('x', 10, 3)}</button>`;
      q(c, 'button').onclick = () => {
        on.delete(p[0]);
        c.remove();
        i.focus();
      };
      box.insertBefore(c, i);
      i.value = '';
      list();
      i.focus();
    };
    i.oninput = list;
    i.onkeydown = (e) => {
      if ((e.key == 'ArrowDown' || e.key == 'ArrowUp') && L.length) {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1);
        qa(ul, 'li').forEach((l, k) => l.classList.toggle('a', k == a));
      } else if (e.key == 'Enter' && L[a]) {
        e.preventDefault();
        add(L[a]);
      } else if (e.key == 'Backspace' && !i.value) {
        const c = i.previousElementSibling;
        if (c) q(c, 'button').click();
      }
    };
    ul.onclick = (e) => {
      const li = e.target.closest('li');
      if (li) add(L[+li.dataset.k]);
    };
    outside(r, () => {
      ul.innerHTML = '';
      i.setAttribute('aria-expanded', 'false');
    });
  },
});
