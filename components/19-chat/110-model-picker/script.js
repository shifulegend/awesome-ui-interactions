const MODELS = [
  ['Qwen 3 32B', '128K context, balanced', 0.9, '#0a5cff', 'Q'],
  ['Llama 3.3 8B', '32K context, fastest', 0.25, '#00a05a', 'L'],
  ['Mistral Small', '64K context, good at code', 0.5, '#c2410c', 'M'],
  ['Phi 4 mini', '16K context, tiny', 0.12, '#1e1c21', 'P'],
];
UI.push({
  id: 'model-picker',
  frame: 'tall',
  title: 'Model picker',
  desc: 'A model menu that shows each model’s context size at a glance.',
  html: `<div class="model-picker"><button class="tr" aria-haspopup="listbox" aria-expanded="false"><span class="ic"></span><span class="nm"><b></b><small></small></span>${ic('chD', 18)}</button><ul role="listbox" tabindex="-1" aria-label="Model">${MODELS.map((m, i) => `<li role="option" id="model-picker-o${i}" aria-selected="${i == 0}"><span class="ic" style="background:${m[3]}">${m[4]}</span><span><b>${m[0]}</b><small><span class="ctx"><i style="width:${m[2] * 100}%"></i></span>${m[1]}</small></span>${ic('check', 16, 2.6)}</li>`).join('')}</ul></div>`,
  init(r) {
    const w = q(r, '.model-picker'),
      tr = q(r, '.tr'),
      ul = q(r, 'ul'),
      L = qa(r, 'li');
    let a = 0,
      s = 0;
    const show = (i) => {
      s = i;
      const m = MODELS[i];
      const ic_ = q(tr, '.ic');
      ic_.style.background = m[3];
      ic_.textContent = m[4];
      q(tr, 'b').textContent = m[0];
      q(tr, 'small').textContent = m[1];
      L.forEach((l, k) => l.setAttribute('aria-selected', k == i));
    };
    const act = (i) => {
      a = i;
      L.forEach((l, k) => l.classList.toggle('ac', k == i));
      ul.setAttribute('aria-activedescendant', 'model-picker-o' + i);
    };
    const op = (v) => {
      w.classList.toggle('op', v);
      tr.setAttribute('aria-expanded', v);
      if (v) {
        act(s);
        ul.focus();
      }
    };
    const pick = (i) => {
      show(i);
      replay(tr, 'sw');
      op(false);
      tr.focus();
    };
    tr.onclick = () => op(!w.classList.contains('op'));
    L.forEach((l, i) => {
      l.onclick = () => pick(i);
      l.onpointerenter = () => act(i);
    });
    ul.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowDown') {
        e.preventDefault();
        act((a + 1) % 4);
      } else if (e.key == 'ArrowUp') {
        e.preventDefault();
        act((a + 3) % 4);
      } else if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        op(false);
        tr.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!w.contains(e.target) && w.classList.contains('op')) op(false);
    });
    show(0);
  },
});
