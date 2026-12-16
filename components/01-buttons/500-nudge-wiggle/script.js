UI.push({
  id: 'nudge-wiggle',
  title: 'Nudge wiggle',
  desc: 'An unfinished step wiggles every few seconds to catch your eye, and stops once you use it.',
  html: `<button class="nudge-wiggle">${ic('user', 18)}Finish your profile</button>`,
  init(r) {
    const b = q(r, 'button');
    let t;
    const go = () => {
      if (RM) return;
      clearInterval(t);
      t = setInterval(() => {
        if (!b.closest('.card') || b.closest('.card').classList.contains('on')) replay(b, 'w');
      }, 3500);
    };
    b.onclick = () => {
      if (b.classList.contains('done')) {
        b.classList.remove('done');
        b.lastChild.textContent = 'Finish your profile';
        go();
        return;
      }
      clearInterval(t);
      b.classList.remove('w');
      b.classList.add('done');
      b.lastChild.textContent = 'Profile complete';
    };
    go();
  },
});
