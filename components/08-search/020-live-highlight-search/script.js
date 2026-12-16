UI.push({
  id: 'live-highlight-search',
  title: 'Live highlight search',
  desc: 'Matches light up as you type, other rows fade, and a clear button pops in.',
  html: `<div class="live-highlight-search"><div class="f">${ic('search', 18)}<input type="text" placeholder="Filter models" aria-label="Filter models"><button class="cl" aria-label="Clear">${ic('x', 16, 2.6)}</button></div><ul>${['Llama 3.3 70B', 'Qwen 3 32B', 'Mistral Small', 'Gemma 3 27B', 'Phi 4 mini'].map((t) => `<li>${t}</li>`).join('')}</ul></div>`,
  init(r) {
    const w = q(r, '.live-highlight-search'),
      i = q(r, 'input'),
      c = q(r, '.cl'),
      L = qa(r, 'li'),
      T = L.map((l) => l.textContent);
    const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    const run = () => {
      const v = i.value.trim().toLowerCase();
      w.classList.toggle('has', !!i.value);
      L.forEach((l, k) => {
        const t = T[k],
          p = v ? t.toLowerCase().indexOf(v) : -1;
        l.classList.toggle('no', !!v && p < 0);
        l.innerHTML =
          p >= 0
            ? esc(t.slice(0, p)) +
              '<mark>' +
              esc(t.slice(p, p + v.length)) +
              '</mark>' +
              esc(t.slice(p + v.length))
            : esc(t);
      });
    };
    i.addEventListener('input', run);
    c.onclick = () => {
      i.value = '';
      run();
      i.focus();
    };
  },
});
