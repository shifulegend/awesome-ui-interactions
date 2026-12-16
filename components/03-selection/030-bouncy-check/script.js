UI.push({
  id: 'bouncy-check',
  title: 'Bouncy check',
  desc: 'The box squashes in when pressed and springs back out with the tick.',
  html: `<div class="bouncy-check">${['Email me updates', 'Weekly digest', 'Product tips'].map((t) => `<label><input type="checkbox"> ${t}</label>`).join('')}</div>`,
  init(r) {},
});
