UI.push({
  id: 'voice-search',
  title: 'Voice search',
  desc: 'The mic opens a listening state with moving bars, shows the words as they’re heard, then drops the query into the box. Scripted here.',
  html: `<div class="voice-search"><div class="f">${ic('search', 16, 2)}<input aria-label="Search" placeholder="Search or speak" autocomplete="off"><button class="mic" aria-label="Search by voice">${ic('mic', 18, 2)}</button></div><div class="ov" hidden aria-live="polite"><div class="bars" aria-hidden="true">${[0, 1, 2, 3, 4].map((k) => `<i style="--k:${k}"></i>`).join('')}</div><b></b><span>Listening… (demo)</span></div></div>`,
  init(r) {
    const m = q(r, '.mic'),
      ov = q(r, '.ov'),
      b = q(ov, 'b'),
      i = q(r, 'input'),
      W = 'weather in goa this weekend'.split(' ');
    let t;
    m.onclick = () => {
      if (!ov.hidden) {
        clearInterval(t);
        ov.hidden = true;
        return;
      }
      ov.hidden = false;
      b.textContent = '';
      let k = 0;
      t = setInterval(
        () => {
          b.textContent += (k ? ' ' : '') + W[k++];
          if (k >= W.length) {
            clearInterval(t);
            later(500, () => {
              i.value = b.textContent;
              ov.hidden = true;
              i.focus();
            });
          }
        },
        RM ? 80 : 300,
      );
    };
  },
});
