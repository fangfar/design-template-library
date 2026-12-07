(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new WeakMap();
  let keyboard = false;
  addEventListener('keydown', () => { keyboard = true; }, true);
  addEventListener('pointerdown', () => { keyboard = false; }, true);

  window.revealLibraryView = element => {
    running.get(element)?.cancel();
    if (reduce.matches || keyboard || !element.animate) return;
    running.set(element, element.animate([
      { opacity: .72 },
      { opacity: 1 },
    ], { duration: 180, easing: 'cubic-bezier(.23, 1, .32, 1)' }));
  };
})();
