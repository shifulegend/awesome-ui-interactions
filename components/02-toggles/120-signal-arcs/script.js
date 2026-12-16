UI.push({
  id: 'signal-arcs',
  title: 'Signal arcs',
  desc: 'Turning Wi-Fi on lights the signal arcs one by one from the dot outwards.',
  html: `<div class="signal-arcs"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path style="--i:0" d="M12 19h.01"/><path style="--i:1" d="M8.5 15.5a5 5 0 0 1 7 0"/><path style="--i:2" d="M5 12a10 10 0 0 1 14 0"/><path style="--i:3" d="M1.5 8.5a15 15 0 0 1 21 0"/></svg><div><b>Wi-Fi</b><small aria-live="polite">Off</small></div><button role="switch" aria-checked="false" aria-label="Wi-Fi"></button></div>`,
  init(r) {
    const w = q(r, '.signal-arcs'),
      b = q(w, 'button'),
      s = q(w, 'small');
    b.onclick = () => {
      const on = !w.classList.contains('on');
      w.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
      s.textContent = on ? 'Home network' : 'Off';
    };
  },
});
