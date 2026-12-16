UI.push({
  id: 'spinning-star',
  title: 'Spinning favourite',
  desc: 'Favouriting spins the star most of a turn as it grows, settling on its points again.',
  html: `<button class="spinning-star" aria-pressed="false" aria-label="Favourite"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4l-6.1 3.5 1.5-6.8-5.2-4.6 6.9-.7z"/></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
