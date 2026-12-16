UI.push({
  id: 'expand-to-textarea',
  title: 'Grows when focused',
  desc: 'A slim one-line comment box that opens into a full text area with buttons once you click into it.',
  html: `<div class="expand-to-textarea"><div class="box"><textarea aria-label="Add a comment" placeholder="Add a comment…"></textarea><div class="act"><button class="g">Cancel</button><button class="p">Comment</button></div></div></div>`,
  init(r) {
    const b = q(r, '.box'),
      a = q(b, 'textarea');
    a.oninput = () => b.classList.toggle('has', !!a.value);
    q(b, '.g').onclick = () => {
      a.value = '';
      b.classList.remove('has');
      a.blur();
    };
    q(b, '.p').onclick = () => {
      if (!a.value.trim()) {
        a.focus();
        return;
      }
      a.value = '';
      a.placeholder = 'Comment posted. Add another…';
      b.classList.remove('has');
      a.blur();
    };
  },
});
