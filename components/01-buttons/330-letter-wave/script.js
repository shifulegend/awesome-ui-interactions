UI.push({
  id: 'letter-wave',
  title: 'Letter wave',
  desc: 'Each letter of the label hops in turn, like a ripple running through the word.',
  html: `<button class="letter-wave" aria-label="Let's go">${[..."Let's go!"].map((c, i) => `<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('')}</button>`,
});
