UI.push({
  id: 'done-sinks',
  title: 'Done sinks',
  desc: 'Ticking a task slides it to the bottom while the rest glide up.',
  html: `<ul class="done-sinks">${['Reply to the design review', 'Book the dentist', 'Export last month’s chats', 'Water the plants'].map((t) => `<li><label><input type="checkbox"><span>${t}</span></label></li>`).join('')}</ul>`,
  init(r) {
    const ul = q(r, '.done-sinks');
    qa(r, 'input').forEach((i) =>
      i.addEventListener('change', () => {
        const L = qa(ul, 'li'),
          f = new Map(L.map((l) => [l, l.getBoundingClientRect().top])),
          li = i.closest('li');
        li.classList.toggle('dn', i.checked);
        const open = L.filter((l) => !l.classList.contains('dn')),
          done = L.filter((l) => l.classList.contains('dn'));
        [...open, ...done].forEach((l) => ul.append(l));
        i.focus({ preventScroll: true });
        if (RM) return;
        qa(ul, 'li').forEach((l) => {
          const d = f.get(l) - l.getBoundingClientRect().top;
          if (!d || !l.animate) return;
          l.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], {
            duration: 400,
            easing: 'cubic-bezier(.2,.8,.2,1)',
          });
        });
      }),
    );
  },
});
