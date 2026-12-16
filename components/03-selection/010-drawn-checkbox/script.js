UI.push({
  id: 'drawn-checkbox',
  title: 'Drawn checkbox',
  desc: 'The tick draws itself in and a line strikes through the finished task.',
  html: `<ul class="drawn-checkbox">${['Draft the release notes', 'Review the prompt', 'Ship the build'].map((t, i) => `<li><label><input type="checkbox"${i == 0 ? ' checked' : ''}><span class="bx">${ic('check', 16, 3)}</span><span class="tx">${t}</span></label></li>`).join('')}</ul>`,
});
