/* Runs after vendor/motion/motion.js. Motion plays the opening; NumberFlow rolls the counts in;
   AutoAnimate slides search results into place. The page works the same without any of them. */
const root = document.documentElement;
const M = window.Motion;
if (M && root.classList.contains('pre')) {
  const { animate, stagger } = M;
  // A short ease-out, not a spring: springs are kept for things you drag
  const ease = { duration: 0.28, ease: [0.23, 1, 0.32, 1] };
  animate('.hero .intro > *', { opacity: [0, 1], y: [12, 0] }, { ...ease, delay: stagger(0.06) });
  animate(
    '.app .part',
    { opacity: [0, 1], y: [12, 0] },
    { ...ease, delay: stagger(0.05, { startDelay: 0.18 }) },
  );
}
root.classList.remove('pre');

try {
  await import('./vendor/number-flow/index.mjs');
  for (const s of document.querySelectorAll('.nf')) {
    const n = +s.dataset.n,
      f = document.createElement('number-flow');
    f.format = { useGrouping: true };
    // Start from the smallest number with as many digits, so the line keeps its width
    f.update(10 ** (String(n).length - 1));
    // Screen readers get the final number once, not each digit as it rolls
    f.setAttribute('aria-hidden', 'true');
    const t = document.createElement('span');
    t.className = 'sr';
    t.textContent = n.toLocaleString('en');
    s.replaceWith(t, f);
    setTimeout(() => f.update(n), 500);
  }
} catch (e) {}
try {
  const { default: autoAnimate } = await import('./vendor/auto-animate/index.mjs');
  autoAnimate(document.getElementById('hits'), { duration: 220 });
} catch (e) {}
