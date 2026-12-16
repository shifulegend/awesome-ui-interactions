UI.push({
  id: 'bell-mute',
  title: 'Bell mute',
  desc: 'Turning alerts on rings the bell; muting draws a slash through it.',
  html: `<div class="col"><button class="bell-mute" aria-pressed="false" aria-label="Mute alerts"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P.bell}<path class="sl" d="M3 3l18 18"/></svg></button><span class="bell-mute-s">Alerts on</span></div>`,
  init(r) {
    const b = q(r, '.bell-mute'),
      s = q(r, '.bell-mute-s');
    b.onclick = () => {
      const m = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', m);
      s.textContent = m ? 'Alerts muted' : 'Alerts on';
      if (!m) replay(b, 'ring');
    };
  },
});
