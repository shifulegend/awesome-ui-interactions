UI.push({
  id: 'copy-code',
  title: 'Copy code',
  desc: 'The code block header has a Copy button that answers with a green tick.',
  html: `<div class="copy-code"><div class="hd">python<button aria-label="Copy code">${ic('copy', 14).replace('<svg', '<svg class="c"')}${ic('check', 14, 3).replace('<svg', '<svg class="k"')}<span class="rsv" data-rsv="Copied">Copy</span></button></div><pre><code><span class="kw">def</span> <span class="fn">tokens</span>(text):
    <span class="cm"># rough count, 4 chars each</span>
    <span class="kw">return</span> <span class="fn">len</span>(text) // <span class="st">4</span></code></pre></div>`,
  init(r) {
    const w = q(r, '.copy-code'),
      b = q(r, 'button'),
      s = q(b, 'span');
    let t;
    b.onclick = () => {
      try {
        navigator.clipboard &&
          navigator.clipboard.writeText(q(r, 'code').textContent).catch(() => {});
      } catch (_) {}
      w.classList.add('ok');
      s.textContent = 'Copied';
      clearTimeout(t);
      t = later(1800, () => {
        w.classList.remove('ok');
        s.textContent = 'Copy';
      });
    };
  },
});
