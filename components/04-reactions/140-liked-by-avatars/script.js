UI.push({
  id: 'liked-by-avatars',
  title: 'Liked by avatars',
  desc: 'Liking slides your own avatar into the front of the stack and rewrites the sentence beside it.',
  html: `<div class="liked-by-avatars"><button aria-pressed="false">♥ Like</button><div class="st">${[
    ['M', '#e6261f'],
    ['J', '#00a05a'],
    ['P', '#ffb400'],
  ]
    .map(([l, c]) => `<i style="background:${c}" aria-hidden="true">${l}</i>`)
    .join('')}</div><span aria-live="polite">Liked by Maya and 12 others</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      st = q(r, '.st'),
      s = q(r, 'span');
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      if (on) {
        st.insertAdjacentHTML('afterbegin', '<i class="me" aria-hidden="true">You</i>');
        s.textContent = 'Liked by you, Maya and 12 others';
      } else {
        q(st, '.me')?.remove();
        s.textContent = 'Liked by Maya and 12 others';
      }
    };
  },
});
