UI.push({
  id: 'delete-with-undo',
  title: 'Delete with undo',
  desc: 'A deleted row slides away and a bar with a shrinking timer offers Undo.',
  html: `<div class="delete-with-undo"><ul>${['Trip ideas', 'Quarterly notes', 'Recipe tweaks'].map((t) => `<li><span>${t}</span><button aria-label="Delete ${t}">${ic('bin', 18)}</button></li>`).join('')}</ul></div><div class="delete-with-undo" style="display:contents"><div class="sb" role="status"><span>Chat deleted</span><button>Undo</button><i></i></div></div>`,
  init(r) {
    const ul = q(r, 'ul'),
      sb = q(r, '.sb');
    let last = null,
      tm;
    const wire = (li) =>
      (q(li, 'button').onclick = () => {
        last = { li, nx: li.nextSibling };
        li.classList.add('rm');
        later(250, () => li.remove());
        q(sb, 'span').textContent = q(li, 'span').textContent + ' deleted';
        sb.classList.remove('op');
        void sb.offsetWidth;
        sb.classList.add('op');
        clearTimeout(tm);
        tm = later(4000, () => {
          sb.classList.remove('op');
          last = null;
        });
      });
    qa(r, 'li').forEach(wire);
    q(sb, 'button').onclick = () => {
      if (!last) return;
      ul.insertBefore(last.li, last.nx && last.nx.parentNode == ul ? last.nx : null);
      void last.li.offsetWidth;
      last.li.classList.remove('rm');
      last = null;
      sb.classList.remove('op');
      clearTimeout(tm);
    };
  },
});
