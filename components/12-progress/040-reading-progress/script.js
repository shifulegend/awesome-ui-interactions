UI.push({
  id: 'reading-progress',
  title: 'Reading progress',
  desc: 'A thin bar at the top tracks how far you have scrolled the text.',
  html: `<div class="reading-progress"><div class="pb"></div><div class="sc" tabindex="0" aria-label="Scrollable article"><b>Why small context windows still work</b>${'<p>Each reply only needs the turns that matter. ChatSpan keeps a running summary of older messages and fetches the few passages that match your question, so a small model sees a short, focused prompt instead of the whole history.</p>'.repeat(4)}</div><span class="pc">0%</span></div>`,
  init(r) {
    const s = q(r, '.sc'),
      b = q(r, '.pb'),
      p = q(r, '.pc');
    s.addEventListener(
      'scroll',
      () => {
        const v = s.scrollTop / Math.max(1, s.scrollHeight - s.clientHeight);
        b.style.transform = `scaleX(${v})`;
        p.textContent = Math.round(v * 100) + '%';
      },
      { passive: true },
    );
  },
});
