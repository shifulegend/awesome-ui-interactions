UI.push({
  id: 'camera-toggle',
  title: 'Camera toggle',
  desc: 'Turning the camera off fades the preview to dark and strikes through the icon.',
  html: `<div class="camera-toggle"><div class="v"><i></i></div><button aria-pressed="false" aria-label="Turn camera off"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/><path class="sl" d="M2 3l20 18"/></svg></button></div>`,
  init(r) {
    const w = q(r, '.camera-toggle'),
      b = q(w, 'button');
    b.onclick = () => {
      const off = !w.classList.contains('off');
      w.classList.toggle('off', off);
      b.setAttribute('aria-pressed', off);
      b.setAttribute('aria-label', off ? 'Turn camera on' : 'Turn camera off');
    };
  },
});
