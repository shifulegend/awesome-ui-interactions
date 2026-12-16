UI.push({
  id: 'long-press-menu',
  title: 'Press and hold for actions',
  desc: 'Holding a message shrinks it slightly while a shade spreads from your finger, then quick actions pop up; right-click or the menu key works too.',
  html: `<div class="long-press-menu"><div class="acts" role="menu" hidden aria-label="Message actions"><button role="menuitem" aria-label="Reply">${ic('chat', 16, 2)}</button><button role="menuitem" aria-label="Copy">${ic('copy', 16, 2)}</button><button role="menuitem" aria-label="Pin">${ic('pin', 16, 2)}</button><button role="menuitem" aria-label="Delete">${ic('bin', 16, 2)}</button></div><div class="msg" tabindex="0" aria-haspopup="menu">Can we move the call to 4?</div><small aria-live="polite">Press and hold the message</small></div>`,
  init(r) {
    const m = q(r, '.msg'),
      acts = q(r, '.acts'),
      s = q(r, 'small');
    let t;
    const open = (x) => {
      acts.hidden = !x;
      if (x) {
        q(acts, 'button').focus();
        s.textContent = 'Pick an action';
      }
    };
    m.addEventListener('pointerdown', (e) => {
      const R = m.getBoundingClientRect();
      m.style.setProperty('--x', e.clientX - R.left + 'px');
      m.style.setProperty('--y', e.clientY - R.top + 'px');
      m.classList.add('press');
      t = setTimeout(
        () => {
          m.classList.remove('press');
          navigator.vibrate?.(15);
          open(true);
        },
        RM ? 200 : 450,
      );
    });
    const cancel = () => {
      clearTimeout(t);
      m.classList.remove('press');
    };
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => m.addEventListener(ev, cancel));
    m.oncontextmenu = (e) => {
      e.preventDefault();
      cancel();
      open(true);
    };
    m.onkeydown = (e) => {
      if (e.key == 'ContextMenu' || (e.shiftKey && e.key == 'F10') || e.key == 'Enter') {
        e.preventDefault();
        open(true);
      }
    };
    qa(acts, 'button').forEach((b, k, B) => {
      b.onclick = () => {
        s.textContent = b.getAttribute('aria-label') + ' chosen';
        open(false);
        m.focus();
      };
      b.onkeydown = (e) => {
        if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') {
          e.preventDefault();
          B[(k + (e.key == 'ArrowRight' ? 1 : -1) + B.length) % B.length].focus();
        } else if (e.key == 'Escape') {
          open(false);
          m.focus();
        }
      };
    });
    outside(r, () => {
      if (!acts.hidden) {
        open(false);
        s.textContent = 'Press and hold the message';
      }
    });
  },
});
