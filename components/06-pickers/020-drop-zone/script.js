UI.push({
  id: 'drop-zone',
  title: 'Drop zone',
  desc: 'Drag a file over the box: it lifts and lights up, then names the file.',
  html: `<label class="drop-zone">${ic('cloud', 30, 1.8)}<span><b>Drop a file</b> or click to choose</span><span class="ok" aria-live="polite"></span><input type="file" aria-label="Choose a file"></label>`,
  init(r) {
    const z = q(r, '.drop-zone'),
      i = q(r, 'input'),
      ok = q(r, '.ok');
    const show = (f) => {
      if (f) ok.textContent = `${f.name}, ${Math.max(1, Math.round(f.size / 1024))} KB ready`;
    };
    ['dragenter', 'dragover'].forEach((k) =>
      z.addEventListener(k, (e) => {
        e.preventDefault();
        z.classList.add('ov');
      }),
    );
    ['dragleave', 'drop'].forEach((k) =>
      z.addEventListener(k, (e) => {
        e.preventDefault();
        z.classList.remove('ov');
      }),
    );
    z.addEventListener('drop', (e) => show(e.dataTransfer.files[0]));
    i.addEventListener('change', () => show(i.files[0]));
  },
});
