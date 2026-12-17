/* Runs after vendor/motion/motion.js and the inlined AutoAnimate. Motion plays the opening;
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

// autoAnimate comes from vendor/auto-animate/index.mjs, which the build inlines just above this
// file, because a script loaded by import() is blocked when the page is opened from disk.
try {
  autoAnimate(document.getElementById('hits'), { duration: 220 });
} catch (e) {}
