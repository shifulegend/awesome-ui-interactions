UI.push({
  id: 'bulk-action-bar',
  title: 'Bulk action bar',
  desc: 'Ticking any row raises a dark bar with the count and actions that apply to all of them at once.',
  html: `<div class="bulk-action-bar"><ul>${['Invoice #2041', 'Invoice #2042', 'Invoice #2043', 'Invoice #2044'].map((n) => `<li><input type="checkbox" aria-label="Select ${n}">${n}</li>`).join('')}</ul><div class="bar" role="toolbar" aria-label="Selected items"><span aria-live="polite"></span><button aria-label="Download selected">${ic('arD', 16, 2)}</button><button aria-label="Archive selected">${ic('folder', 16, 2)}</button><button aria-label="Delete selected">${ic('bin', 16, 2)}</button><button aria-label="Clear selection">${ic('x', 16, 2)}</button></div></div>`,
  init(r) {
    const bar = q(r, '.bar'),
      s = q(bar, 'span');
    const up = () => {
      const n = qa(r, 'li input:checked').length;
      bar.classList.toggle('on', n > 0);
      s.textContent = n ? `${n} selected` : '';
    };
    r.addEventListener('change', up);
    const [dl, ar, del, clr] = qa(bar, 'button');
    clr.onclick = () => {
      qa(r, 'li input').forEach((i) => (i.checked = false));
      up();
    };
    const remove = () => {
      qa(r, 'li input:checked').forEach((i) => {
        const li = i.closest('li');
        li.classList.add('gone');
        i.checked = false;
        later(RM ? 0 : 300, () => li.remove());
      });
      up();
    };
    del.onclick = remove;
    ar.onclick = remove;
    dl.onclick = () => {
      s.textContent = 'Downloading…';
      later(900, up);
    };
  },
});
