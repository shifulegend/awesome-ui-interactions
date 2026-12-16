UI.push({
  id: 'folding-breadcrumbs',
  title: 'Folding breadcrumbs',
  desc: 'Middle levels hide behind an ellipsis that unfolds on click.',
  html: `<nav class="folding-breadcrumbs" aria-label="Breadcrumb"><a href="#i38">Home</a><span class="sep">/</span><button class="ell" aria-label="Show 2 hidden levels">…</button><span class="sep">/</span><span class="hd"><a href="#i38">Workspace</a><span class="sep">/</span><a href="#i38">Research</a><span class="sep">/</span></span><a href="#i38">Models</a><span class="sep">/</span><span class="cur" aria-current="page">Qwen 3</span></nav>`,
  init(r) {
    const n = q(r, '.folding-breadcrumbs');
    q(r, '.ell').onclick = () => {
      n.classList.add('ex');
      q(r, '.hd a').focus();
    };
    qa(r, 'a').forEach((a) => (a.onclick = (e) => e.preventDefault()));
    r.addEventListener('dblclick', () => n.classList.remove('ex'));
  },
});
