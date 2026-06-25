// Loading screen controller
export function initLoading(): void {
  const overlay = document.getElementById('loading-overlay');
  if (!overlay) return;

  const minDisplay = 500; // 最少显示 0.5 秒
  const maxDisplay = 2500; // 最多 2.5 秒，防止个别资源加载失败时加载页卡住不消失
  const startTime = performance.now();
  let hidden = false;

  function hide() {
    if (hidden) return;
    hidden = true;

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

  // 兜底：到 maxDisplay 强制收起，避免页面卡在加载态
  setTimeout(hide, maxDisplay);

  if (document.readyState === 'loading') {
    // 用 DOMContentLoaded 而非 load：不用等大图下载完，DOM 一就绪就准备收起
    document.addEventListener('DOMContentLoaded', hide);
  } else {
    hide();
  }
}
