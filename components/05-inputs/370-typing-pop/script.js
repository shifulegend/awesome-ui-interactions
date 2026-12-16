UI.push({
  id: 'typing-pop',
  title: 'Letters pop in',
  desc: 'Each new letter you type springs up into place, while the real input sits underneath for accessibility.',
  html: `<div class="typing-pop"><label for="typing-pop-i">Name your project</label><div class="f"><input id="typing-pop-i" autocomplete="off" spellcheck="false"><div class="v" aria-hidden="true"></div></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      v = q(r, '.v');
    let prev = '';
    i.oninput = () => {
      const t = i.value;
      let same = 0;
      while (same < prev.length && same < t.length && prev[same] == t[same]) same++;
      v.innerHTML = [...t]
        .map((c, k) => `<span class="${k >= same ? 'n' : ''}">${escH(c)}</span>`)
        .join('');
      prev = t;
    };
  },
});
