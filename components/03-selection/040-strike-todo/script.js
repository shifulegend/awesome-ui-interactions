UI.push({
  id: 'strike-todo',
  title: 'Strike-through to-do',
  desc: 'Ticking an item draws a line through its text from left to right and greys it out.',
  html: `<div class="strike-todo">${['Buy oat milk', 'Call the plumber', 'Renew passport', 'Water the plants'].map((t) => `<label><input type="checkbox"><span>${t}</span></label>`).join('')}</div>`,
  init(r) {},
});
