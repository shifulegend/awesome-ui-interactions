UI.push({
  id: 'ghost-complete',
  title: 'Ghost text completion',
  desc: 'The likely rest of your query appears faintly after the cursor; Tab or the right arrow accepts it.',
  html: `<div class="ghost-complete"><label for="ghost-complete-i">Search recipes</label><div class="f"><span class="gh" aria-hidden="true"></span><input id="ghost-complete-i" autocomplete="off" spellcheck="false" placeholder="Try “pa”"><kbd hidden>Tab</kbd></div></div>`,
  init(r) {
    const W = [
        'pasta with roasted tomatoes',
        'pancakes for one',
        'paneer butter masala',
        'banana bread',
        'baked salmon',
        'chickpea curry',
        'chocolate chip cookies',
        'lemon rice',
      ],
      i = q(r, 'input'),
      g = q(r, '.gh'),
      k = q(r, 'kbd');
    let rest = '';
    const up = () => {
      const v = i.value,
        m = v && W.find((w) => w.startsWith(v.toLowerCase()) && w.length > v.length);
      rest = m ? m.slice(v.length) : '';
      g.innerHTML = rest ? `<b>${escH(v)}</b>${escH(rest)}` : '';
      k.hidden = !rest;
    };
    i.oninput = up;
    i.onkeydown = (e) => {
      if (
        rest &&
        (e.key == 'Tab' || (e.key == 'ArrowRight' && i.selectionStart == i.value.length))
      ) {
        e.preventDefault();
        i.value += rest;
        up();
      }
    };
    i.onblur = () => {
      g.innerHTML = '';
      k.hidden = true;
    };
    i.onfocus = up;
  },
});
