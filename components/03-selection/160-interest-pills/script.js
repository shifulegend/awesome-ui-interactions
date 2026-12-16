UI.push({
  id: 'interest-pills',
  title: 'Interest pills',
  desc: 'Each pill floods with its own colour from the exact point you tapped.',
  html: `<div class="interest-pills" role="group" aria-label="Interests">${[
    ['Hiking', '#00a05a'],
    ['Jazz', '#8a5cf6'],
    ['Cooking', '#e6261f'],
    ['Startups', '#0a5cff'],
    ['Yoga', '#ff7a00'],
    ['Chess', '#333'],
  ]
    .map(([t, c]) => `<button aria-pressed="false" style="--c:${c}">${t}</button>`)
    .join('')}</div>`,
  init(r) {
    qa(r, 'button').forEach((b) =>
      b.addEventListener('click', (e) => {
        const R = b.getBoundingClientRect();
        if (e.clientX) {
          b.style.setProperty('--x', e.clientX - R.left + 'px');
          b.style.setProperty('--y', e.clientY - R.top + 'px');
        }
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
      }),
    );
  },
});
