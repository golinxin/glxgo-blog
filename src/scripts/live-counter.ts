// Live site running time counter
export function initLiveCounter(): () => void {
  const container = document.getElementById('counter-display');
  if (!container) return () => {};

  const launchStr = container.dataset.launch;
  if (!launchStr) return () => {};

  const launchDate = new Date(launchStr);
  const yearsEl = document.getElementById('counter-years');
  const daysEl = document.getElementById('counter-days');
  const hoursEl = document.getElementById('counter-hours');
  const minsEl = document.getElementById('counter-minutes');
  const secsEl = document.getElementById('counter-seconds');

  if (!yearsEl || !daysEl || !hoursEl || !minsEl || !secsEl) return () => {};

  let rafId: number;
  let lastTick = 0;

  function tick(now: number) {
    // Update ~once per second
    if (now - lastTick < 1000) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    lastTick = now;

    const diff = Date.now() - launchDate.getTime();
    const totalSec = Math.floor(diff / 1000);
    const years = Math.floor(totalSec / (365.25 * 24 * 3600));
    const days = Math.floor((totalSec % (365.25 * 24 * 3600)) / (24 * 3600));
    const hours = Math.floor((totalSec % (24 * 3600)) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    yearsEl.textContent = String(years);
    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours);
    minsEl.textContent = String(mins);
    secsEl.textContent = String(secs);

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(rafId);
}
