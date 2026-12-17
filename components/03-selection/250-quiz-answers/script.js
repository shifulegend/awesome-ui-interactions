UI.push({
  id: 'quiz-answers',
  frame: 'tall',
  title: 'Quiz answers',
  desc: 'Pick an answer and it shakes red if wrong, while the right one lights up green either way.',
  html: `<div class="quiz-answers"><p>Which planet has the shortest day?</p>${['Earth', 'Jupiter', 'Mars', 'Venus'].map((t) => `<button>${t}<span aria-hidden="true"></span></button>`).join('')}<button class="btn g" style="justify-content:center;border:0;margin-top:10px" hidden>Try again</button></div>`,
  init(r) {
    const w = q(r, '.quiz-answers'),
      bs = qa(w, 'button').slice(0, 4),
      again = qa(w, 'button')[4];
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          const right = bs[1];
          right.classList.add('ok');
          right.lastChild.textContent = '✓';
          if (b != right) {
            b.classList.add('bad');
            b.lastChild.textContent = '✕';
          }
          bs.forEach((x) => (x.disabled = true));
          w.classList.add('done');
          again.hidden = false;
          again.focus();
        }),
    );
    again.onclick = () => {
      bs.forEach((x) => {
        x.disabled = false;
        x.className = '';
        x.lastChild.textContent = '';
      });
      w.classList.remove('done');
      again.hidden = true;
    };
  },
});
