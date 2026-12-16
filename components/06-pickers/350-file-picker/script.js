UI.push({
  id: 'file-picker',
  title: 'File chooser with list',
  desc: 'Chosen files appear as a list with readable sizes, and files over the size limit are flagged rather than silently dropped.',
  html: `<div class="file-picker"><label class="b"><input type="file" multiple><em>Choose files</em><span>Up to 5 MB each</span></label><ul aria-live="polite"></ul><button class="ex">Add example files</button></div>`,
  init(r) {
    const ul = q(r, 'ul'),
      inp = q(r, 'input');
    const size = (n) =>
      n < 1024
        ? n + ' B'
        : n < 1048576
          ? (n / 1024).toFixed(0) + ' KB'
          : (n / 1048576).toFixed(1) + ' MB';
    const add = (fs) =>
      fs.forEach((f) => {
        const li = document.createElement('li');
        const bad = f.size > 5 * 1048576;
        if (bad) li.className = 'bad';
        li.innerHTML = `${ic('file', 14, 2)}<span>${escH(f.name)}</span><small>${bad ? 'Too big · ' : ''}${size(f.size)}</small><button aria-label="Remove ${escH(f.name)}">${ic('x', 12, 2.5)}</button>`;
        q(li, 'button').onclick = () => li.remove();
        ul.appendChild(li);
      });
    inp.onchange = () => {
      add([...inp.files]);
      inp.value = '';
    };
    q(r, '.ex').onclick = () =>
      add([
        { name: 'brief.pdf', size: 482133 },
        { name: 'moodboard.png', size: 2310221 },
        { name: 'site-recording.mov', size: 9812331 },
      ]);
  },
});
