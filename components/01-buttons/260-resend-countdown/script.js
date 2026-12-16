UI.push({
  id: 'resend-countdown',
  title: 'Resend countdown',
  desc: 'After sending a code, the button waits out a short timer before you can ask again.',
  html: `<div class="resend-countdown"><span>We sent a code to your email</span><button><i></i><span>Resend code</span></button></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(b, 'span'),
      i = q(b, 'i');
    let t;
    const run = () => {
      let n = 10;
      b.disabled = true;
      i.style.transition = 'none';
      i.style.transform = 'scaleX(1)';
      void i.offsetWidth;
      i.style.transition = 'transform 10s linear';
      i.style.transform = 'scaleX(0)';
      s.textContent = `Resend in ${n}s`;
      clearInterval(t);
      t = setInterval(() => {
        n--;
        if (n <= 0) {
          clearInterval(t);
          b.disabled = false;
          s.textContent = 'Resend code';
          return;
        }
        s.textContent = `Resend in ${n}s`;
      }, 1000);
    };
    b.onclick = run;
  },
});
