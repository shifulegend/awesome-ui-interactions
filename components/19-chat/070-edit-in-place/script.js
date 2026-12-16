UI.push({
  id: 'edit-in-place',
  title: 'Edit in place',
  desc: 'Your sent message turns into an editable box, and saving flashes it green.',
  html: `<div class="edit-in-place"><div class="bu me">Summarise this in three bullets</div><button class="ed">${ic('edit', 14)}Edit</button><div class="fm"><textarea aria-label="Edit message"></textarea><div class="row"><button class="btn g cn">Cancel</button><button class="btn sv">Save and resend</button></div></div><span class="nt" aria-live="polite"></span></div>`,
  init(r) {
    const w = q(r, '.edit-in-place'),
      bu = q(r, '.bu'),
      t = q(r, 'textarea'),
      nt = q(r, '.nt');
    const op = (v) => {
      w.classList.toggle('ing', v);
      if (v) {
        t.value = bu.textContent;
        t.focus();
        t.select();
      } else q(r, '.ed').focus();
    };
    q(r, '.ed').onclick = () => op(true);
    q(r, '.cn').onclick = () => op(false);
    const save = () => {
      const v = t.value.trim();
      if (!v) return;
      bu.textContent = v;
      op(false);
      replay(bu, 'fl');
      later(700, () => bu.classList.remove('fl'));
      nt.textContent = 'Edited, new reply on its way';
    };
    q(r, '.sv').onclick = save;
    t.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') op(false);
      if (e.key == 'Enter' && !e.shiftKey) {
        e.preventDefault();
        save();
      }
    });
  },
});
