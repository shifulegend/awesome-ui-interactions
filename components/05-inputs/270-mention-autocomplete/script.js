UI.push({
  id: 'mention-autocomplete',
  title: 'Mention autocomplete',
  desc: 'Typing @ opens a list of people that narrows as you type; arrows and Enter pick one into the text.',
  html: `<div class="mention-autocomplete"><textarea aria-label="Comment" aria-autocomplete="list" aria-controls="mention-autocomplete-l" placeholder="Type @ to mention someone"></textarea><ul id="mention-autocomplete-l" role="listbox" hidden></ul></div>`,
  init(r) {
    const a = q(r, 'textarea'),
      l = q(r, 'ul'),
      P = [
        ['Asha Rao', '#e6261f'],
        ['Arjun Das', '#0a5cff'],
        ['Dev Mehta', '#00a05a'],
        ['Lina Ortiz', '#ffb400'],
        ['Sam Lee', '#8a5cf6'],
      ];
    let hits = [],
      k = 0,
      at = -1;
    const close = () => {
      l.hidden = true;
      at = -1;
      a.removeAttribute('aria-activedescendant');
    };
    const draw = () => {
      l.innerHTML = hits
        .map(
          ([n, c], j) =>
            `<li role="option" id="mention-autocomplete-${j}" aria-selected="${j == k}"><i style="background:${c}" aria-hidden="true">${n[0]}</i>${n}</li>`,
        )
        .join('');
      l.hidden = !hits.length;
      a.setAttribute('aria-activedescendant', 'mention-autocomplete-' + k);
      qa(l, 'li').forEach(
        (li, j) =>
          (li.onmousedown = (e) => {
            e.preventDefault();
            k = j;
            pick();
          }),
      );
    };
    const pick = () => {
      const p = a.selectionStart,
        name = hits[k][0];
      a.value = a.value.slice(0, at) + '@' + name + ' ' + a.value.slice(p);
      const c = at + name.length + 2;
      a.setSelectionRange(c, c);
      close();
      a.focus();
    };
    a.oninput = () => {
      const p = a.selectionStart ?? a.value.length,
        m = a.value.slice(0, p).match(/(^|\s)@(\w*)$/);
      if (!m) {
        close();
        return;
      }
      at = p - m[2].length - 1;
      hits = P.filter(([n]) => n.toLowerCase().includes(m[2].toLowerCase()));
      k = 0;
      draw();
    };
    a.onkeydown = (e) => {
      if (l.hidden) return;
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        k = (k + (e.key == 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
        draw();
      } else if (e.key == 'Enter' || e.key == 'Tab') {
        e.preventDefault();
        pick();
      } else if (e.key == 'Escape') close();
    };
    a.onblur = () => later(100, close);
  },
});
