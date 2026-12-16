UI.push({
  id: 'select-all-table',
  title: 'Select all rows',
  desc: 'The header box selects every row, shows a dash when only some are picked, and the caption keeps count.',
  html: `<div class="select-all-table"><table><thead><tr><th><input type="checkbox" class="a" aria-label="Select all"></th><th>File</th><th>Size</th></tr></thead><tbody>${[
    ['report.pdf', '2 MB'],
    ['logo.svg', '14 KB'],
    ['notes.md', '3 KB'],
    ['clip.mp4', '48 MB'],
  ]
    .map(
      ([f, s]) =>
        `<tr><td><input type="checkbox" aria-label="${f}"></td><td>${f}</td><td>${s}</td></tr>`,
    )
    .join('')}</tbody><caption aria-live="polite">None selected</caption></table></div>`,
  init(r) {
    const a = q(r, '.a'),
      cs = qa(r, 'tbody input'),
      c = q(r, 'caption');
    const up = () => {
      const n = cs.filter((x) => x.checked).length;
      a.checked = n == cs.length;
      a.indeterminate = n && n < cs.length;
      c.textContent = n ? `${n} of ${cs.length} selected` : 'None selected';
    };
    a.onchange = () => {
      cs.forEach((x) => (x.checked = a.checked));
      up();
    };
    cs.forEach((x) => (x.onchange = up));
  },
});
