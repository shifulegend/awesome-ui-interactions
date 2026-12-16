UI.push({
  id: 'row-hover-actions',
  title: 'Actions on row hover',
  desc: 'Row actions stay out of sight until you hover or tab into a row, then slide in over the date so lists stay calm.',
  html: `<div class="row-hover-actions"><ul>${[
    ['Send invoice to Acme', 'Today'],
    ['Review homepage copy', 'Tue'],
    ['Book flights for offsite', 'Fri'],
  ]
    .map(
      ([t, d]) =>
        `<li><span>${t}</span><small>${d}</small><div class="a"><button aria-label="Complete ${t}">${ic('check', 14, 2.5)}</button><button aria-label="Snooze ${t}">${ic('moon', 14, 2)}</button><button aria-label="Delete ${t}">${ic('bin', 14, 2)}</button></div></li>`,
    )
    .join('')}</ul></div>`,
  init(r) {
    qa(r, 'li').forEach((li) => {
      const [c, s, d] = qa(li, 'button');
      c.onclick = () => li.classList.toggle('done');
      s.onclick = () => {
        q(li, 'small').textContent = 'Next week';
      };
      d.onclick = () => {
        const n = li.nextElementSibling || li.previousElementSibling;
        li.remove();
        q(n || r, 'button')?.focus();
      };
    });
  },
});
