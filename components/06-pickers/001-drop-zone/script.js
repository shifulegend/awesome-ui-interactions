UI.push({
  id: 'drop-zone',
  title: 'Drop zone',
  desc: 'A file drop area through its whole life: hover, focus, a file dragged over it, a file it turns away, uploading, done and removing. Drag a PDF or a picture onto it, choose one, or use the sample buttons; then pick a state above to try each look.',
  states: ['hover', 'focus', 'drag', 'reject', 'upload', 'done', 'remove'],
  looks: {
    hover: ['tint', 'border', 'lift'],
    focus: ['ring', 'glow', 'fill'],
    drag: ['lift', 'glow', 'dash', 'grow'],
    reject: ['shake', 'red', 'note'],
    upload: ['bar', 'ring', 'stripes'],
    done: ['tick', 'flash', 'settle'],
    remove: ['slide', 'fade', 'shrink'],
  },
  html: `<div class="drop-zone"><div class="k"><div class="em"><span class="ui" aria-hidden="true">${ic('upload', 22)}</span><p class="hd"><span class="a">Drop a PDF or a picture here</span><span class="b">Let go to upload</span></p><p class="sb">or <button class="ch" type="button">choose a file</button>, up to 5 MB</p></div><div class="fl"><span class="fi" aria-hidden="true"><span class="f">${ic('file', 18)}</span><span class="t">${ic('check', 16, 2.6)}</span></span><span class="nm"></span><span class="sz"></span><button class="rm" type="button">${ic('x', 16, 2.2)}<span class="sr">Remove file</span></button><i class="pb" aria-hidden="true"></i></div><input class="in" type="file" accept=".pdf,image/*" tabindex="-1" aria-hidden="true"></div><p class="nt" aria-live="polite"></p><div class="bt"><button class="btn g s1" type="button">Drop a sample PDF</button><button class="btn g s2" type="button">Drop a ZIP</button></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      nm = q(r, '.nm'),
      sz = q(r, '.sz'),
      nt = q(r, '.nt'),
      inp = q(r, '.in'),
      ch = q(r, '.ch'),
      MAX = 5 * 1024 * 1024,
      OK = /^(application\/pdf|image\/)/,
      UPLOAD = 1400,
      TICK = 90,
      REJECT = 1200,
      DONE = 1100,
      REMOVE = 300,
      SAMPLES = {
        s1: { name: 'Lease agreement.pdf', size: 1258291, type: 'application/pdf' },
        s2: { name: 'Photos.zip', size: 8808038, type: 'application/zip' },
      };
    lookDefaults(k, this.looks);
    let real = 0,
      demo = 0,
      file = null,
      p = 0,
      tm,
      run;
    const mb = (n) => (n / 1048576).toFixed(1).replace(/\.0$/, '') + ' MB';
    const kindOf = (f) => (f.name.split('.').pop() || 'that').toUpperCase();
    // Draw the zone: empty, or one file uploading (p under 1) or uploaded
    const paint = (f, pp) => {
      k.toggleAttribute('data-has', !!f);
      k.toggleAttribute('data-sent', !!f && pp >= 1);
      k.style.setProperty('--p', pp);
      if (!f) return;
      nm.textContent = f.name;
      sz.textContent =
        pp >= 1 ? `${mb(f.size)}, uploaded` : `${Math.round(pp * 100)}% of ${mb(f.size)}`;
      q(r, '.rm .sr').textContent = pp >= 1 ? `Remove ${f.name}` : `Stop uploading ${f.name}`;
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        ch.classList.remove('fx-on');
        // Back to live: the real file, or none
        if (!k.__life.forced) {
          if (demo) ((demo = 0), (nt.textContent = ''), paint(file, p));
          return;
        }
        demo = 1;
        nt.textContent = '';
        const f = file || SAMPLES.s1;
        if (s == 'reject')
          (paint(null, 0), (nt.textContent = 'That’s a ZIP file. Use a PDF or a picture.'));
        else if (s == 'upload') paint(f, 0.6);
        else if (s == 'done' || s == 'remove') paint(f, 1);
        else paint(s == 'drag' ? null : file, p);
        if (s == 'focus') ch.classList.add('fx-on');
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms, then) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(ms, () => {
        if (k.dataset.state == s) L.set(null);
        then && then();
      });
    };
    const take = (f) => {
      if (!f) return;
      if (!OK.test(f.type) || f.size > MAX) {
        nt.textContent = !OK.test(f.type)
          ? `That’s a ${kindOf(f)} file. Use a PDF or a picture.`
          : `That file is ${mb(f.size)}. The limit is 5 MB.`;
        return moment('reject', REJECT);
      }
      clearInterval(run);
      nt.textContent = '';
      file = { name: f.name, size: f.size };
      p = 0;
      paint(file, p);
      L.set('upload');
      // A pretend upload: it moves in small steps, never quite evenly
      const t0 = Date.now();
      run = setInterval(() => {
        p = Math.min(1, (Date.now() - t0) / UPLOAD);
        paint(file, p);
        if (p < 1) return;
        clearInterval(run);
        nt.textContent = `${file.name} uploaded`;
        moment('done', DONE);
      }, TICK);
    };
    const drop = () => {
      if (!file) return;
      clearInterval(run);
      const was = file.name;
      moment('remove', REMOVE, () => {
        file = null;
        p = 0;
        paint(null, 0);
        nt.textContent = `${was} removed`;
        ch.focus();
      });
    };
    ch.addEventListener('click', () => inp.click());
    inp.addEventListener('change', () => (take(inp.files[0]), (inp.value = '')));
    q(r, '.rm').addEventListener('click', drop);
    q(r, '.s1').addEventListener('click', () => take(SAMPLES.s1));
    q(r, '.s2').addEventListener('click', () => take(SAMPLES.s2));
    // Dragging a file over the zone; leaving to a child doesn't count as leaving
    k.addEventListener('dragenter', (e) => (e.preventDefault(), L.set('drag')));
    k.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    });
    k.addEventListener('dragleave', (e) => {
      if (!k.contains(e.relatedTarget) && k.dataset.state == 'drag') L.set(null);
    });
    k.addEventListener('drop', (e) => {
      e.preventDefault();
      if (k.dataset.state == 'drag') L.set(null);
      take(e.dataTransfer && e.dataTransfer.files[0]);
    });
  },
});
