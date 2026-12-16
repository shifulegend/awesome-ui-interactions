UI.push({
  id: 'heart-burst',
  title: 'Heart burst',
  desc: 'Liking pops the heart out of a fading ring with a scatter of coloured dots.',
  html: `<button class="heart-burst" aria-pressed="false" aria-label="Like"><span class="ring"></span>${Array.from({ length: 8 }, (_, k) => `<i style="--a:${k * 45}deg;background:hsl(${k * 45} 80% 60%)"></i>`).join('')}<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z"/></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
