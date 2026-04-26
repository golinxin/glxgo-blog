// Scroll-triggered reveal animations via Intersection Observer
export function initScrollReveal(): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  const elements = document.querySelectorAll<HTMLElement>('.reveal');
  for (const el of elements) {
    observer.observe(el);
  }

  return () => observer.disconnect();
}
