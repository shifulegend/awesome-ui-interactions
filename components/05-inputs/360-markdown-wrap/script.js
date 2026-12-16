UI.push({
  id: 'markdown-wrap',
  title: 'Wrap selection',
  desc: 'Select some text and press B, I or the code button to wrap it in Markdown, or press again to unwrap.',
  html: `<div class="markdown-wrap"><div role="toolbar" aria-label="Formatting"><button data-m="**" aria-label="Bold">B</button><button data-m="_" aria-label="Italic"><i>I</i></button><button data-m="\`" aria-label="Code">&lt;/&gt;</button><button data-m="~~" aria-label="Strikethrough"><s>S</s></button></div><textarea aria-label="Message">Select a word in this sentence and make it bold.</textarea></div>`,
  init(r) {
    const a = q(r, 'textarea');
    qa(r, '[role=toolbar] button').forEach((b) => {
      b.onmousedown = (e) => e.preventDefault();
      b.onclick = () => {
        const m = b.dataset.m,
          s = a.selectionStart ?? 0,
          e = a.selectionEnd ?? 0,
          v = a.value,
          L = m.length;
        let ns, ne;
        if (v.slice(s - L, s) == m && v.slice(e, e + L) == m) {
          a.value = v.slice(0, s - L) + v.slice(s, e) + v.slice(e + L);
          ns = s - L;
          ne = e - L;
        } else {
          a.value = v.slice(0, s) + m + v.slice(s, e) + m + v.slice(e);
          ns = s + L;
          ne = e + L;
        }
        a.focus();
        a.setSelectionRange(ns, ne);
      };
    });
  },
});
