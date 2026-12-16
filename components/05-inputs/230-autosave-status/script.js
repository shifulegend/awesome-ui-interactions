UI.push({
  id: 'autosave-status',
  title: 'Autosave status',
  desc: 'Shows Editing while you type, Saving a moment after you pause, then Saved with the time.',
  html: `<div class="autosave-status" data-s="saved"><header><b>Meeting notes</b><span class="st" role="status"><i></i><span>Saved</span></span></header><textarea aria-label="Meeting notes">Agreed to ship the beta on Friday.</textarea></div>`,
  init(r) {
    const w = q(r, '.autosave-status'),
      s = q(w, '.st span');
    let t1, t2;
    q(w, 'textarea').oninput = () => {
      w.dataset.s = 'editing';
      s.textContent = 'Editing…';
      clearTimeout(t1);
      clearTimeout(t2);
      t1 = later(800, () => {
        w.dataset.s = 'saving';
        s.textContent = 'Saving…';
        t2 = later(700, () => {
          w.dataset.s = 'saved';
          s.textContent =
            'Saved at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        });
      });
    };
  },
});
