// Simple crossfade image carousel for preview cards
export function initImageCarousel(container: HTMLElement, images: string[], interval = 3000): () => void {
  if (!container || images.length === 0) return () => {};

  // Create image elements
  const imgs: HTMLImageElement[] = [];
  for (const src of images) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.className = 'carousel-img';
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 0.8s ease;';
    container.appendChild(img);
    imgs.push(img);
  }

  let current = 0;
  imgs[0].style.opacity = '1';

  let timer: ReturnType<typeof setInterval>;

  function start() {
    timer = setInterval(() => {
      imgs[current].style.opacity = '0';
      current = (current + 1) % imgs.length;
      imgs[current].style.opacity = '1';
    }, interval);
  }

  start();

  // Pause on hover
  container.addEventListener('mouseenter', () => clearInterval(timer));
  container.addEventListener('mouseleave', start);

  return () => {
    clearInterval(timer);
    for (const img of imgs) img.remove();
  };
}
