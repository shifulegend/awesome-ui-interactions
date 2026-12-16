UI.push({
  id: 'jump-to-first-error',
  title: 'Jump to the first error',
  desc: 'Submitting a long form scrolls back to the first problem, focuses it and flashes a ring around it.',
  html: `<form class="jump-to-first-error" novalidate>${['First name', 'Last name', 'Email', 'Phone', 'City'].map((t, k) => `<label>${t}<input name="f${k}" ${k == 0 ? 'value="Ana"' : ''} required autocomplete="off"><em hidden>Please fill this in</em></label>`).join('')}<button class="btn">Submit</button></form>`,
  init(r) {
    const f = q(r, 'form');
    f.onsubmit = (e) => {
      e.preventDefault();
      let first = null;
      qa(f, 'input').forEach((i) => {
        const bad = !i.value.trim();
        i.setAttribute('aria-invalid', bad);
        i.nextElementSibling.hidden = !bad;
        if (bad && !first) first = i;
      });
      if (!first) return;
      f.scrollTo?.({ top: first.parentNode.offsetTop - f.offsetTop - 8 });
      first.focus({ preventScroll: true });
      first.classList.remove('hl');
      void first.offsetWidth;
      first.classList.add('hl');
    };
    qa(f, 'input').forEach(
      (i) =>
        (i.oninput = () => {
          if (i.value.trim()) {
            i.setAttribute('aria-invalid', 'false');
            i.nextElementSibling.hidden = true;
          }
        }),
    );
  },
});
