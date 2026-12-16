UI.push({
  id: 'app-menubar',
  title: 'Desktop menu bar',
  desc: 'Like a desktop app: once one menu is open, hovering or pressing left and right moves straight to the next menu.',
  html: `<div class="app-menubar"><div role="menubar" aria-label="App"></div><output aria-live="polite"></output></div>`,
  init(r) {
    const M = {
        File: [
          ['New', '⌘N'],
          ['Open…', '⌘O'],
          ['Save', '⌘S'],
        ],
        Edit: [
          ['Undo', '⌘Z'],
          ['Redo', '⇧⌘Z'],
          ['Find', '⌘F'],
        ],
        View: [
          ['Zoom in', '⌘+'],
          ['Zoom out', '⌘−'],
          ['Full screen', '⌃⌘F'],
        ],
      },
      bar = q(r, '[role=menubar]'),
      o = q(r, 'output');
    bar.innerHTML = Object.entries(M)
      .map(
        ([n, L]) =>
          `<div><button class="top" role="menuitem" aria-haspopup="menu" aria-expanded="false" tabindex="${n == 'File' ? 0 : -1}">${n}</button><div role="menu" hidden aria-label="${n}">${L.map(([a, k]) => `<button role="menuitem" tabindex="-1">${a}<kbd>${k}</kbd></button>`).join('')}</div></div>`,
      )
      .join('');
    const T = qa(bar, '.top');
    let open = -1;
    const set = (i, focusItem) => {
      T.forEach((t, k) => {
        t.setAttribute('aria-expanded', k == i);
        t.nextElementSibling.hidden = k != i;
        t.tabIndex = k == (i < 0 ? 0 : i) ? 0 : -1;
      });
      open = i;
      if (i >= 0 && focusItem) q(T[i].nextElementSibling, 'button').focus();
    };
    T.forEach((t, k) => {
      t.onclick = () => set(open == k ? -1 : k, true);
      t.onpointerenter = () => {
        if (open >= 0 && open != k) {
          set(k);
          t.focus();
        }
      };
      t.onkeydown = (e) => {
        if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') {
          e.preventDefault();
          const n = (k + (e.key == 'ArrowRight' ? 1 : -1) + T.length) % T.length;
          if (open >= 0) set(n, true);
          else T[n].focus();
        } else if (e.key == 'ArrowDown' || e.key == 'Enter' || e.key == ' ') {
          e.preventDefault();
          set(k, true);
        }
      };
      const L = qa(t.nextElementSibling, 'button');
      L.forEach((b, j) => {
        b.onclick = () => {
          o.textContent = `${t.textContent} › ${b.firstChild.textContent}`;
          set(-1);
          t.focus();
        };
        b.onkeydown = (e) => {
          if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
            e.preventDefault();
            L[(j + (e.key == 'ArrowDown' ? 1 : -1) + L.length) % L.length].focus();
          } else if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') {
            e.preventDefault();
            set((k + (e.key == 'ArrowRight' ? 1 : -1) + T.length) % T.length, true);
          } else if (e.key == 'Escape') {
            set(-1);
            t.focus();
          }
        };
      });
    });
    outside(r, () => {
      if (open >= 0) set(-1);
    });
  },
});
