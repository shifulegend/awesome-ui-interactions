UI.push({
  id: 'hold-to-love',
  title: 'Tap to like, hold to love',
  desc: 'A quick tap gives a thumbs up; keep holding and it swells into a heart.',
  html: `<div class="hold-to-love-box"><div class="hold-to-love"><button aria-label="Like. Hold for love">🤍</button><span aria-live="polite">Tap to like, hold to love</span></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'span');
    let t,
      held = false,
      state = '';
    const set = (g, txt) => {
      b.textContent = g;
      s.textContent = txt;
      b.classList.remove('pop', 'grow');
      void b.offsetWidth;
      b.classList.add('pop');
    };
    b.addEventListener('pointerdown', () => {
      held = false;
      b.classList.add('grow');
      t = later(800, () => {
        held = true;
        state = 'love';
        set('❤️', 'You loved this');
      });
    });
    const end = () => {
      clearTimeout(t);
      b.classList.remove('grow');
    };
    b.addEventListener('pointerleave', end);
    b.addEventListener('pointercancel', end);
    b.addEventListener('pointerup', () => {
      end();
      if (held) return;
      if (state) {
        state = '';
        set('🤍', 'Tap to like, hold to love');
      } else {
        state = 'like';
        set('👍', 'You liked this');
      }
    });
    b.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' && !e.repeat) {
        e.preventDefault();
        if (state) {
          state = '';
          set('🤍', 'Tap to like, hold to love');
        } else {
          state = 'like';
          set('👍', 'You liked this');
        }
      }
      if (e.key == 'l') {
        state = 'love';
        set('❤️', 'You loved this');
      }
    });
  },
});
