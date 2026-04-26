// Particle starfield for hero section
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  hue: number;
}

interface ParticleOptions {
  count?: number;
  maxDist?: number;
  baseSpeed?: number;
  hueRange?: [number, number];
}

export function initParticles(canvas: HTMLCanvasElement, opts: ParticleOptions = {}): () => void {
  const { count: _count, maxDist: _maxDist, baseSpeed = 0.5, hueRange } = opts;
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let particles: Particle[] = [];
  let animId: number;
  let mouseX = 0;
  let mouseY = 0;
  let mouseActive = false;

  const isMobile = window.innerWidth < 768;
  const count = _count ?? (isMobile ? 80 : 150);
  const connectDist = _maxDist ?? (isMobile ? 100 : 150);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx!.setTransform(1, 0, 0, 1, 0, 0);
    ctx!.scale(dpr, dpr);
  }

  function createParticles() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    particles = Array.from({ length: count }, () => {
      const hue = hueRange
        ? hueRange[0] + Math.random() * (hueRange[1] - hueRange[0])
        : [166, 180, 194][Math.floor(Math.random() * 3)] + Math.random() * 15;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * baseSpeed,
        vy: (Math.random() - 0.5) * baseSpeed,
        r: Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        hue,
      };
    });
  }

  function draw() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;

    ctx!.clearRect(0, 0, w, h);

    // Update & draw connections
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Mouse attraction
      if (mouseActive) {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += (dx / dist) * 0.02;
          p.vy += (dy / dist) * 0.02;
        }
      }

      // Wrap edges
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      // Damping
      p.vx *= 0.999;
      p.vy *= 0.999;

      // Draw connections to nearby particles
      if (!isMobile) {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectDist) {
            const alpha = (1 - dist / connectDist) * 0.15;
            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(q.x, q.y);
            ctx!.strokeStyle = `hsla(240, 60%, 60%, ${alpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }
    }

    // Draw particles
    for (const p of particles) {
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx!.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.opacity})`;
      ctx!.fill();

      // Glow
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx!.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.opacity * 0.12})`;
      ctx!.fill();
    }

    animId = requestAnimationFrame(draw);
  }

  function onMouseMove(e: MouseEvent) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function onMouseEnter() { mouseActive = true; }
  function onMouseLeave() { mouseActive = false; }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => { resize(); createParticles(); });
  window.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseenter', onMouseEnter);
  document.addEventListener('mouseleave', onMouseLeave);

  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseenter', onMouseEnter);
    document.removeEventListener('mouseleave', onMouseLeave);
  };
}
