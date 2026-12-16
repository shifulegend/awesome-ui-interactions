UI.push({
  id: 'inline-confirm',
  title: 'Inline confirm',
  desc: 'A small question pops right above the button instead of a full dialog.',
  html: `<div class="inline-confirm-w"><div class="inline-confirm"><div class="pp" role="dialog" aria-label="Confirm"><p>Clear all 14 messages in this chat?</p><div class="row"><button class="btn g no">Cancel</button><button class="btn dg ys">Clear</button></div></div><button class="btn g tr" aria-expanded="false">Clear chat</button></div><p aria-live="polite"></p></div>`,
  init(r) {
    const w = q(r, '.inline-confirm'),
      tr = q(r, '.tr'),
      p = q(r, '.inline-confirm-w>p');
    const op = (v) => {
      w.classList.toggle('op', v);
      tr.setAttribute('aria-expanded', v);
      if (v) q(r, '.no').focus();
    };
    tr.onclick = () => op(!w.classList.contains('op'));
    q(r, '.no').onclick = () => {
      op(false);
      tr.focus();
    };
    q(r, '.ys').onclick = () => {
      op(false);
      p.textContent = 'Chat cleared';
      tr.focus();
    };
    w.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        op(false);
        tr.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!w.contains(e.target)) op(false);
    });
  },
});
