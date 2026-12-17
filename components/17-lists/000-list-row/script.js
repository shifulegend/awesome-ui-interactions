UI.push({
  id: 'list-row',
  title: 'List row',
  desc: 'A to-do row through its whole life: added, hovered, focused, dragged, ticked off, edited and deleted. Add a task, drag a row by its grip (or use the arrow keys on it), tick one, edit one, delete one, then pick a state above to try each look.',
  states: ['enter', 'hover', 'focus', 'drag', 'done', 'edit', 'leave'],
  looks: {
    enter: ['slide', 'fade', 'pop', 'flash'],
    hover: ['tint', 'actions', 'lift', 'bar'],
    focus: ['ring', 'bar', 'tint'],
    drag: ['lift', 'tilt', 'outline'],
    done: ['strike', 'sweep', 'pop'],
    edit: ['field', 'underline', 'glow'],
    leave: ['slide', 'shrink', 'fade'],
  },
  html: `<div class="list-row"><ul class="ls" aria-label="Trip to-dos"></ul><p class="em">All clear. <button class="rs" type="button">Bring the list back</button></p><form class="ad"><input class="nw" type="text" placeholder="Add a task" aria-label="New task" maxlength="60"><button class="ab" type="submit" aria-label="Add task">${ic('plus', 18)}</button></form><span class="sr" role="status"></span></div>`,
  init(r) {
    const w = q(r, '.list-row'),
      ls = q(r, '.ls'),
      nw = q(r, '.nw'),
      sr = q(r, '.sr'),
      looks = this.looks,
      START = [
        'Book the train to Sintra',
        'Pack the phone charger',
        'Reply to Maya about Saturday',
      ],
      ENTER = 420,
      DONE = 900,
      LEAVE = 300,
      GAP = 4;
    const say = (t) => (sr.textContent = t);
    const rows = () => qa(ls, '.r');
    const looksFrom = () => {
      const f = rows()[0],
        o = {};
      Object.keys(looks).forEach((s) => (o[s] = (f && f.getAttribute('data-' + s)) || looks[s][0]));
      return o;
    };
    const add = (text, enter = true) => {
      const li = document.createElement('li'),
        cur = looksFrom();
      li.className = 'r';
      li.innerHTML = `<button class="gp" type="button">${ic('grip', 16)}</button><button class="cb" type="button" role="checkbox" aria-checked="false">${ic('check', 14)}</button><span class="tx"></span><input class="ed" type="text" maxlength="60" tabindex="-1"><span class="ac"><button class="eb" type="button">${ic('edit', 16)}</button><button class="db" type="button">${ic('bin', 16)}</button></span>`;
      Object.entries(cur).forEach(([s, l]) => li.setAttribute('data-' + s, l));
      ls.append(li);
      if (enter) ls.scrollTop = ls.scrollHeight;
      wire(li, text);
      w.removeAttribute('data-empty');
      if (enter) li.__set('enter');
      return li;
    };
    const name = (li, t) => {
      q(li, '.tx').textContent = t;
      q(li, '.ed').setAttribute('aria-label', 'Edit ' + t);
      q(li, '.gp').setAttribute('aria-label', `Move ${t}. Use the up and down arrow keys.`);
      q(li, '.cb').setAttribute('aria-label', 'Done: ' + t);
      q(li, '.eb').setAttribute('aria-label', 'Edit ' + t);
      q(li, '.db').setAttribute('aria-label', 'Delete ' + t);
    };
    const wire = (li, text) => {
      const tx = q(li, '.tx'),
        ed = q(li, '.ed'),
        cb = q(li, '.cb'),
        gp = q(li, '.gp');
      let real = 0;
      name(li, text);
      const L0 = life(li, {
        settle: { enter: ENTER, done: DONE },
        onState: (s) => {
          ed.tabIndex = s == 'edit' ? 0 : -1;
          if (real) return;
          // A forced state shows the row as it would be
          if (s == 'edit') ed.value = tx.textContent;
          if (s != 'drag') li.style.removeProperty('translate');
        },
      });
      const set = (x) => ((real = 1), L0.set(x), (real = 0));
      li.__set = set;
      cb.addEventListener('click', () => {
        const on = cb.getAttribute('aria-checked') != 'true';
        cb.setAttribute('aria-checked', on);
        li.toggleAttribute('data-ticked', on);
        if (on) set('done');
        else set(null);
        say(`${tx.textContent} ${on ? 'done' : 'not done'}`);
      });
      const edit = () => {
        ed.value = tx.textContent;
        set('edit');
        ed.focus({ preventScroll: true });
        ed.select();
      };
      const stop = (keep) => {
        if (li.dataset.state != 'edit') return;
        const v = ed.value.trim();
        if (keep && v && v != tx.textContent) (name(li, v), say('Renamed to ' + v));
        set(null);
      };
      q(li, '.eb').addEventListener('click', edit);
      tx.addEventListener('dblclick', edit);
      ed.addEventListener('keydown', (e) => {
        if (e.key == 'Enter') (e.preventDefault(), stop(true), q(li, '.eb').focus());
        if (e.key == 'Escape') (stop(false), q(li, '.eb').focus());
      });
      ed.addEventListener('blur', () => stop(true));
      q(li, '.db').addEventListener('click', () => {
        set('leave');
        say(tx.textContent + ' deleted');
        later(RM ? 0 : LEAVE, () => {
          const n = li.nextElementSibling || li.previousElementSibling;
          li.remove();
          if (n) q(n, '.db').focus({ preventScroll: true });
          else ((w.dataset.empty = ''), q(w, '.rs').focus({ preventScroll: true }));
        });
      });
      // Dragging by the grip; the rows it passes step aside
      let y0, i0, to, h, all;
      drag(gp, {
        down: (e) => {
          if (li.dataset.state == 'edit') return false;
          all = rows();
          i0 = to = all.indexOf(li);
          h = li.offsetHeight + GAP;
          y0 = e.clientY;
          set('drag');
        },
        move: (e) => {
          const dy = e.clientY - y0;
          li.style.translate = `0 ${dy}px`;
          if (!h) return;
          to = Math.max(0, Math.min(all.length - 1, i0 + Math.round(dy / h)));
          all.forEach((o, j) => {
            if (o == li) return;
            const s = j > i0 && j <= to ? -h : j < i0 && j >= to ? h : 0;
            o.style.translate = s ? `0 ${s}px` : '';
          });
        },
        up: () => {
          const dy = parseFloat((li.style.translate || '0 0').split(' ')[1]) || 0;
          ls.classList.add('nt');
          all.forEach((o) => o != li && o.style.removeProperty('translate'));
          if (to != i0) ls.insertBefore(li, to > i0 ? all[to].nextSibling : all[to]);
          li.style.translate = `0 ${dy - (to - i0) * h}px`;
          void li.offsetWidth;
          ls.classList.remove('nt');
          set(null);
          li.style.removeProperty('translate');
          if (to != i0) say(`${tx.textContent} moved to position ${to + 1} of ${all.length}`);
        },
      });
      gp.addEventListener('keydown', (e) => {
        const all = rows(),
          i = all.indexOf(li),
          j = e.key == 'ArrowUp' ? i - 1 : e.key == 'ArrowDown' ? i + 1 : -1;
        if (j < 0 || j >= all.length || (e.key != 'ArrowUp' && e.key != 'ArrowDown')) return;
        e.preventDefault();
        ls.insertBefore(li, j > i ? all[j].nextSibling : all[j]);
        gp.focus({ preventScroll: true });
        say(`${tx.textContent} moved to position ${j + 1} of ${all.length}`);
      });
    };
    q(w, '.ad').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = nw.value.trim();
      if (!v) return nw.focus();
      add(v);
      nw.value = '';
      say(v + ' added');
    });
    q(w, '.rs').addEventListener('click', () => {
      START.forEach((t, i) => later(RM ? 0 : i * 90, () => add(t)));
      later(RM ? 0 : 60, () => nw.focus({ preventScroll: true }));
      say('List restored');
    });
    START.forEach((t) => add(t, false));
    lookDefaults(rows()[0], looks);
  },
});
