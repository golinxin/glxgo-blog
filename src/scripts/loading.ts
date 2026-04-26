// Loading screen controller
export function initLoading(): void {
  const overlay = document.getElementById('loading-overlay');
  if (!overlay) return;

  const minDisplay = 1500; // minimum display time
  const startTime = performance.now();

  function hide() {
    const elapsed = performance.now() - startTime;
    const remaining = Math.max(0, minDisplay - elapsed);

    setTimeout(() => {
      overlay!.classList.add('hidden');
      // Remove from DOM after transition
      overlay!.addEventListener('transitionend', () => {
        overlay!.style.display = 'none';
      }, { once: true });
    }, remaining);
  }

  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide);
  }
}
