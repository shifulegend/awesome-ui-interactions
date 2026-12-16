UI.push({
  id: 'language-picker',
  title: 'Language picker',
  desc: 'Each language is written in its own script with the English name beside it, and search matches either one.',
  html: `<div class="language-picker"><input aria-label="Search languages" placeholder="Search languages"><ul role="listbox" aria-label="Language"></ul></div>`,
  init(r) {
    const L = [
        ['English', 'English', 'en'],
        ['हिन्दी', 'Hindi', 'hi'],
        ['বাংলা', 'Bengali', 'bn'],
        ['தமிழ்', 'Tamil', 'ta'],
        ['Español', 'Spanish', 'es'],
        ['Français', 'French', 'fr'],
        ['日本語', 'Japanese', 'ja'],
        ['العربية', 'Arabic', 'ar'],
        ['Deutsch', 'German', 'de'],
        ['Português', 'Portuguese', 'pt'],
      ],
      ul = q(r, 'ul'),
      i = q(r, 'input');
    let sel = 'en';
    const draw = () => {
      const v = i.value.trim().toLowerCase();
      ul.innerHTML =
        L.filter(([a, b]) => !v || a.toLowerCase().includes(v) || b.toLowerCase().includes(v))
          .map(
            ([a, b, c]) =>
              `<li><button role="option" aria-selected="${c == sel}" data-c="${c}" lang="${c}"><b>${a}</b>${a != b ? `<small lang="en">${b}</small>` : ''}${c == sel ? ic('check', 14, 3) : ''}</button></li>`,
          )
          .join('') || '<li style="padding:8px;color:var(--mute)">No language found</li>';
    };
    i.oninput = draw;
    ul.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) {
        sel = b.dataset.c;
        draw();
      }
    };
    draw();
  },
});
