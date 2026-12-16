UI.push({
  id: 'context-meter',
  title: 'Context meter',
  desc: 'A bar shows how full the model’s memory is, and compacts the history when it nears the limit.',
  html: `<div class="context-meter"><div class="lb"><span>Context used</span><span><b class="u">2,100</b> of 8,000 tokens</span></div><div class="br" role="meter" aria-label="Context used" aria-valuemin="0" aria-valuemax="8000"><i class="s"></i><i class="h"></i><i class="m"></i></div><div class="lg"><span style="--c:#8b8f99">System</span><span style="--c:var(--blue)">History</span><span style="--c:var(--amber)">New</span></div><p class="st" aria-live="polite"></p><div class="row"><button class="btn ad">Add a message</button><button class="btn g cp">Compact now</button></div></div>`,
  init(r) {
    const S = q(r, '.s'),
      H = q(r, '.h'),
      M = q(r, '.m'),
      u = q(r, '.u'),
      st = q(r, '.st'),
      br = q(r, '.br'),
      T = 8000;
    let s = 600,
      h = 1200,
      m = 300,
      busy = 0;
    const draw = () => {
      S.style.width = (s / T) * 100 + '%';
      H.style.width = (h / T) * 100 + '%';
      M.style.width = (m / T) * 100 + '%';
      const t = s + h + m;
      u.textContent = t.toLocaleString('en-US');
      br.setAttribute('aria-valuenow', t);
    };
    const compact = () => {
      if (busy || h < 800) return;
      busy = 1;
      st.textContent = 'Compacting older turns…';
      st.style.color = 'var(--green)';
      H.classList.add('sq');
      later(RM ? 0 : 500, () => {
        h = Math.round((h + m) * 0.25);
        m = 0;
        draw();
        later(600, () => {
          H.classList.remove('sq');
          st.textContent = 'Summarised. The chat keeps going.';
          busy = 0;
        });
      });
    };
    q(r, '.ad').onclick = () => {
      if (busy) return;
      h += m;
      m = 500 + Math.round(Math.random() * 500);
      draw();
      const t = s + h + m;
      if (t > T * 0.8) {
        st.style.color = 'var(--red)';
        st.textContent = 'Nearly full';
        later(700, compact);
      } else {
        st.style.color = '';
        st.textContent = '';
      }
    };
    q(r, '.cp').onclick = compact;
    draw();
  },
});
