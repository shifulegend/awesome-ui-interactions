UI.push({
  id: 'slug-preview',
  title: 'Link preview from title',
  desc: 'As you type a title, the web address underneath is built from it live, lower-case and hyphenated.',
  html: `<div class="slug-preview"><label for="slug-preview-i">Post title</label><input id="slug-preview-i" value="10 Tips for Calmer Mornings!" autocomplete="off"><code aria-live="polite">example.com/blog/<b></b></code></div>`,
  init(r) {
    const i = q(r, 'input'),
      b = q(r, 'code b');
    const up = () =>
      (b.textContent =
        i.value
          .normalize('NFKD')
          .replace(/[̀-ͯ]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'untitled');
    i.oninput = up;
    up();
  },
});
