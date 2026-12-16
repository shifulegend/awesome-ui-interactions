UI.push({
  id: 'inline-help',
  title: 'Inline help',
  desc: 'A small question mark beside the label opens an explanation in place, pushing the field down rather than covering it.',
  html: `<div class="inline-help"><div class="lb"><label for="inline-help-i">GSTIN</label><button aria-expanded="false" aria-controls="inline-help-h" aria-label="What is a GSTIN?">?</button></div><div class="h" id="inline-help-h"><p>Your 15-character GST number. You’ll find it on your registration certificate or any GST invoice you’ve issued.</p></div><input id="inline-help-i" maxlength="15" autocomplete="off" spellcheck="false"></div>`,
  init(r) {
    const b = q(r, '.lb button'),
      h = q(r, '.h');
    b.onclick = () => {
      const o = !h.classList.contains('open');
      h.classList.toggle('open', o);
      b.setAttribute('aria-expanded', o);
    };
  },
});
