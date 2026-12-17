UI.push({
  id: 'format-toolbar',
  title: 'Format toggles',
  desc: 'Bold, italic, underline and strike each switch on independently and restyle the sample text.',
  html: `<div class="format-toolbar-box"><div class="format-toolbar"><div role="toolbar" aria-label="Text format"><button aria-pressed="false" data-k="b" aria-label="Bold"><b>B</b></button><button aria-pressed="false" data-k="i" aria-label="Italic"><i>I</i></button><button aria-pressed="false" data-k="u" aria-label="Underline"><u>U</u></button><button aria-pressed="false" data-k="s" aria-label="Strikethrough"><s>S</s></button></div><p>The quick brown fox</p></div></div>`,
  init(r) {
    const p = q(r, 'p'),
      st = { b: 'fontWeight:800', i: 'fontStyle:italic' };
    qa(r, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
          const on = (k) => q(r, `[data-k="${k}"]`).getAttribute('aria-pressed') == 'true';
          p.style.fontWeight = on('b') ? '800' : '';
          p.style.fontStyle = on('i') ? 'italic' : '';
          p.style.textDecoration = [on('u') && 'underline', on('s') && 'line-through']
            .filter(Boolean)
            .join(' ');
        }),
    );
  },
});
