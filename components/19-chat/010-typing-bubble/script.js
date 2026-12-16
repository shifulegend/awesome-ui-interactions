UI.push({
  id: 'typing-bubble',
  title: 'Typing bubble',
  desc: 'Three dots breathe in a bubble while the reply is on its way, then the message pops in.',
  html: `<div class="cw typing-bubble"><div class="ms" aria-live="polite"><div class="bu me">Can you summarise the meeting?</div><div class="bu ai ty" aria-label="Assistant is typing"><i></i><i></i><i></i></div></div><button class="btn g" style="align-self:center">Replay</button></div>`,
  init(r) {
    const ms = q(r, '.ms');
    let tm;
    const run = () => {
      clearTimeout(tm);
      ms.innerHTML =
        '<div class="bu me">Can you summarise the meeting?</div><div class="bu ai ty" aria-label="Assistant is typing"><i></i><i></i><i></i></div>';
      tm = later(2000, () => {
        q(ms, '.ty').remove();
        ms.insertAdjacentHTML(
          'beforeend',
          '<div class="bu ai in">Three decisions: ship Friday, keep the old API, and review costs in May.</div>',
        );
      });
    };
    q(r, '.btn').onclick = run;
    r.addEventListener('seen', run);
  },
});
