UI.push({
  id: 'unsaved-bar',
  title: 'Unsaved changes bar',
  desc: 'Editing any field slides up a bar to save or discard; putting the value back by hand hides it again.',
  html: `<div class="unsaved-bar"><label>Display name<input value="Maya" autocomplete="off"></label><label>Bio<input value="Making small things" autocomplete="off"></label><div class="bar" role="region" aria-label="Unsaved changes"><span aria-live="polite">Unsaved changes</span><button class="g">Discard</button><button class="s">Save</button></div></div>`,
  init(r) {
    const w = q(r, '.unsaved-bar'),
      is = qa(w, 'input'),
      sp = q(w, '.bar span');
    let base = is.map((i) => i.value);
    const up = () =>
      w.classList.toggle(
        'dirty',
        is.some((i, k) => i.value != base[k]),
      );
    is.forEach(
      (i) =>
        (i.oninput = () => {
          sp.textContent = 'Unsaved changes';
          up();
        }),
    );
    q(w, '.g').onclick = () => {
      is.forEach((i, k) => (i.value = base[k]));
      up();
    };
    q(w, '.s').onclick = () => {
      base = is.map((i) => i.value);
      sp.textContent = 'Saved';
      later(500, up);
    };
  },
});
