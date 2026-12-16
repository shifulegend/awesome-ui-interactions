UI.push({
  id: 'step-tracker',
  title: 'Step tracker',
  desc: 'The line fills between steps and each finished circle swaps its number for a tick.',
  html: `<div class="col"><div class="step-tracker">${['Upload', 'Index', 'Ready'].map((t, i) => `<div class="st"><span class="c"><span>${i + 1}</span>${ic('check', 16, 3)}</span>${t}</div>`).join('')}</div><div class="row"><button class="btn g bk">Back</button><button class="btn nx">Next</button></div></div>`,
  init(r) {
    const S = qa(r, '.st'),
      nx = q(r, '.nx'),
      bk = q(r, '.bk');
    let c = 0;
    const draw = () => {
      S.forEach((s, i) => {
        s.classList.toggle('dn', i < c);
        s.classList.toggle('cu', i == c);
      });
      bk.disabled = c == 0;
      nx.textContent = c >= 3 ? 'Restart' : 'Next';
    };
    nx.onclick = () => {
      c = c >= 3 ? 0 : c + 1;
      draw();
    };
    bk.onclick = () => {
      c = Math.max(0, c - 1);
      draw();
    };
    draw();
  },
});
