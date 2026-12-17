/* Runs after vendor/motion/motion.js. Motion plays the opening; NumberFlow rolls the counts in;
   AutoAnimate slides search results into place. The page works the same without any of them. */
const root = document.documentElement;
const M = window.Motion;
if (M && root.classList.contains('pre')) {
  const { animate, stagger } = M;
  const spring = { type: 'spring', stiffness: 220, damping: 26 };
  animate('.hero .intro > *', { opacity: [0, 1], y: [16, 0] }, { ...spring, delay: stagger(0.07) });
  animate(
    '.app .part',
    { opacity: [0, 1], y: [20, 0] },
    { ...spring, delay: stagger(0.06, { startDelay: 0.2 }) },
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
    s.replaceWith(f);
    setTimeout(() => f.update(n), 500);
  }
} catch (e) {}
try {
  const { default: autoAnimate } = await import('./vendor/auto-animate/index.mjs');
  autoAnimate(document.getElementById('hits'), { duration: 220 });
} catch (e) {}
