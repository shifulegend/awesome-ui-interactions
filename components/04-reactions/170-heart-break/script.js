UI.push({
  id: 'heart-break',
  title: 'Heartbreak unlike',
  desc: 'Removing a like cracks the heart in two before it fades back to grey.',
  html: `<button class="heart-break" aria-pressed="true" aria-label="Liked">${['l', 'r'].map((s) => `<svg class="${s}" viewBox="0 0 24 24" width="54" height="54" fill="currentColor" aria-hidden="true"><path d="${s == 'l' ? 'M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6L12 8l-2 4 3 3-1.5 2 .5 4z' : 'M12 21s7.5-4.6 9.6-9.1C23.1 8.4 21 4.5 17.3 4.5c-2.1 0-3.6 1.1-4.6 2.6L12 8l-2 4 3 3-1.5 2 .5 4z'}"/></svg>`).join('')}</button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.classList.remove('br');
      if (!on) {
        void b.offsetWidth;
        b.classList.add('br');
      }
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Liked' : 'Like');
    };
  },
});
