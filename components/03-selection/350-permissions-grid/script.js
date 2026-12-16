UI.push({
  id: 'permissions-grid',
  title: 'Permissions grid',
  desc: 'Tick roles against actions; giving Edit also gives View, and taking View away takes Edit too.',
  html: `<div class="permissions-grid"><table><thead><tr><th></th><th>View</th><th>Edit</th><th>Delete</th></tr></thead><tbody>${['Owner', 'Editor', 'Guest'].map((g) => `<tr><th scope="row">${g}</th>${['View', 'Edit', 'Delete'].map((a) => `<td><button role="checkbox" aria-checked="false" aria-label="${g} can ${a.toLowerCase()}" data-a="${a}">${ic('check', 14, 3)}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  init(r) {
    qa(r, 'tbody tr').forEach((tr) => {
      const b = (a) => q(tr, `[data-a="${a}"]`),
        set = (a, v) => b(a).setAttribute('aria-checked', v),
        is = (a) => b(a).getAttribute('aria-checked') == 'true';
      qa(tr, 'button').forEach(
        (x) =>
          (x.onclick = () => {
            const a = x.dataset.a,
              v = !is(a);
            set(a, v);
            if (v && a != 'View') set('View', true);
            if (!v && a == 'View') {
              set('Edit', false);
              set('Delete', false);
            }
          }),
      );
    });
  },
});
