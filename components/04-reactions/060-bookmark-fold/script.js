UI.push({
  id: 'bookmark-fold',
  title: 'Bookmark fold',
  desc: 'The bookmark fills from the top and hops, and the label flips to Saved.',
  html: `<button class="bookmark-fold" aria-pressed="false"><span class="bk">${ic('book', 22)}<span class="fl">${ic('book', 22)}</span></span><span class="lb"><span>Save chat</span><span>Saved</span></span></button>`,
  init(r) {
    const b = q(r, '.bookmark-fold');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
