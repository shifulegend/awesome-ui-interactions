UI.push({
  id: 'emoji-picker',
  title: 'Emoji picker',
  desc: 'Search by name or jump between groups; hovering an emoji shows its name in the footer before you pick it.',
  html: `<div class="emoji-picker"><input aria-label="Search emoji" placeholder="Search emoji"><nav role="tablist"></nav><div class="g" role="grid" aria-label="Emoji"></div><footer aria-live="polite"><span></span><small>Pick an emoji</small></footer></div>`,
  init(r) {
    const E = {
        Smileys: [
          ['😀', 'grinning'],
          ['😂', 'tears of joy'],
          ['🥲', 'smile with tear'],
          ['😍', 'heart eyes'],
          ['🤔', 'thinking'],
          ['😴', 'sleeping'],
          ['😎', 'cool'],
          ['🥳', 'party'],
          ['😬', 'grimace'],
          ['🙃', 'upside down'],
          ['😇', 'halo'],
          ['🤯', 'mind blown'],
          ['😤', 'huff'],
          ['🫠', 'melting'],
        ],
        Hands: [
          ['👍', 'thumbs up'],
          ['👏', 'clap'],
          ['🙌', 'raised hands'],
          ['👋', 'wave'],
          ['🤝', 'handshake'],
          ['✌️', 'victory'],
          ['🙏', 'folded hands'],
          ['💪', 'muscle'],
          ['👌', 'ok'],
          ['🤞', 'fingers crossed'],
        ],
        Nature: [
          ['🌱', 'seedling'],
          ['🌸', 'blossom'],
          ['🔥', 'fire'],
          ['🌈', 'rainbow'],
          ['⭐', 'star'],
          ['🌙', 'moon'],
          ['☀️', 'sun'],
          ['🌊', 'wave water'],
          ['🍀', 'clover'],
        ],
        Food: [
          ['🍕', 'pizza'],
          ['☕', 'coffee'],
          ['🍩', 'doughnut'],
          ['🥑', 'avocado'],
          ['🍜', 'noodles'],
          ['🍎', 'apple'],
          ['🧁', 'cupcake'],
          ['🍉', 'watermelon'],
        ],
      },
      K = Object.keys(E),
      nav = q(r, 'nav'),
      g = q(r, '.g'),
      inp = q(r, 'input'),
      fs = q(r, 'footer span'),
      fl = q(r, 'footer small');
    let tab = 0;
    nav.innerHTML =
      K.map(
        (k, j) =>
          `<button role="tab" aria-selected="${!j}" aria-label="${k}">${E[k][0][0]}</button>`,
      ).join('') + '<i></i>';
    const bar = q(nav, 'i');
    const show = (list) => {
      g.innerHTML = list.length
        ? list.map(([e, n]) => `<button aria-label="${n}" data-n="${n}">${e}</button>`).join('')
        : '<small style="grid-column:1/-1;color:var(--mute);padding:10px">No emoji found</small>';
    };
    const setTab = (j) => {
      tab = j;
      qa(nav, 'button').forEach((b, i) => b.setAttribute('aria-selected', i == j));
      bar.style.translate = j * 100 + '%';
      inp.value = '';
      show(E[K[j]]);
    };
    qa(nav, 'button').forEach((b, j) => (b.onclick = () => setTab(j)));
    inp.oninput = () => {
      const v = inp.value.trim().toLowerCase();
      if (!v) return setTab(tab);
      show(K.flatMap((k) => E[k]).filter(([, n]) => n.includes(v)));
    };
    const hov = (b) => {
      if (b) {
        fs.textContent = b.textContent;
        fl.textContent = b.dataset.n;
      }
    };
    g.onpointerover = (e) => hov(e.target.closest('button'));
    g.addEventListener('focusin', (e) => hov(e.target.closest('button')));
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        hov(b);
        fl.textContent = 'Picked ' + b.dataset.n;
      }
    };
    setTab(0);
  },
});
