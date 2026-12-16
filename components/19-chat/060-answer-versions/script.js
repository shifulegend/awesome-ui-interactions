UI.push({
  id: 'answer-versions',
  title: 'Answer versions',
  desc: 'Regenerate spins up a new answer, and arrows flip between the versions.',
  html: `<div class="answer-versions"><div class="bu ai" aria-live="polite"><p>Try a 20-minute walk after lunch; it helps focus in the afternoon.</p></div><div class="tb"><button class="pv" aria-label="Previous version">${ic('chD', 16, 2.4).replace('<svg', '<svg style="rotate:90deg"')}</button><span class="n">1 / 1</span><button class="nx" aria-label="Next version">${ic('chD', 16, 2.4).replace('<svg', '<svg style="rotate:-90deg"')}</button><button class="rf" aria-label="Regenerate">${ic('refresh', 17)}</button></div></div>`,
  init(r) {
    const bu = q(r, '.bu'),
      n = q(r, '.n'),
      pv = q(r, '.pv'),
      nx = q(r, '.nx'),
      rf = q(r, '.rf'),
      A = [
        'Block your first hour for deep work before opening any messages.',
        'Keep a short list of three must-dos and stop when they are done.',
        'Take a 5-minute break every 50 minutes, away from the screen.',
      ];
    let c = 0,
      k = 0;
    const show = (i) => {
      c = i;
      qa(bu, 'p').forEach((p, j) => p.classList.toggle('h', j != i));
      n.textContent = `${i + 1} / ${bu.children.length}`;
      pv.disabled = i == 0;
      nx.disabled = i == bu.children.length - 1;
    };
    pv.onclick = () => show(c - 1);
    nx.onclick = () => show(c + 1);
    rf.onclick = () => {
      if (rf.classList.contains('sp')) return;
      rf.classList.add('sp');
      later(800, () => {
        rf.classList.remove('sp');
        if (bu.children.length >= 6) bu.firstElementChild.remove();
        const p = document.createElement('p');
        p.className = 'h';
        p.textContent = A[k++ % 3];
        bu.append(p);
        void p.offsetWidth;
        show(bu.children.length - 1);
      });
    };
    show(0);
  },
});
