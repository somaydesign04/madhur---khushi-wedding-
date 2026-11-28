import { useEffect, useRef } from 'react';

interface CinematicParticlesProps {
  /** 'petals' = rose & marigold petals + subtle gold dust; 'gold' = warm celestial embers; 'shower' = celebratory burst from top */
  variant?: 'petals' | 'gold' | 'shower';
  density?: number;
  burstKey?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  kind: 'rose' | 'marigold' | 'gold';
  shimmerPhase: number;
}

const PETAL_COLORS = {
  rose: ['#B2304C', '#D85E73', '#8E1F3A', '#E79CA6'],
  marigold: ['#D98232', '#F0A43E', '#C4681E', '#F5C468'],
  gold: ['#F5E2B8', '#D2AE69', '#FFF3DE', '#E5B85C'],
};

export function CinematicParticles({
  variant = 'petals',
  density = 26,
  burstKey = 0,
  className = '',
}: CinematicParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    const createParticle = (startAtTop = false, isBurst = false): Particle => {
      let kind: Particle['kind'] = 'gold';
      if (variant === 'petals' || variant === 'shower') {
        const r = Math.random();
        kind = r < 0.44 ? 'rose' : r < 0.78 ? 'marigold' : 'gold';
      }

      if (isBurst) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 1.6 + Math.random() * 4.2;
        return {
          x: width * (0.25 + Math.random() * 0.5),
          y: variant === 'shower' ? -10 - Math.random() * 60 : height * (0.35 + Math.random() * 0.25),
          vx: Math.cos(angle) * speed * (variant === 'shower' ? 0.45 : 1),
          vy: variant === 'shower' ? 1.8 + Math.random() * 2.8 : Math.sin(angle) * speed - 0.8,
          size: kind === 'gold' ? 2 + Math.random() * 3.5 : 7 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.08,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.04 + Math.random() * 0.06,
          opacity: 0.65 + Math.random() * 0.35,
          kind,
          shimmerPhase: Math.random() * Math.PI * 2,
        };
      }

      return {
        x: Math.random() * Math.max(width, 320),
        y: startAtTop ? -20 - Math.random() * 120 : Math.random() * Math.max(height, 320),
        vx: (Math.random() - 0.5) * 0.55,
        vy: kind === 'gold' ? -0.15 - Math.random() * 0.35 : 0.45 + Math.random() * 0.85,
        size: kind === 'gold' ? 1.6 + Math.random() * 2.8 : 6.5 + Math.random() * 7.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.025,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.02 + Math.random() * 0.035,
        opacity: kind === 'gold' ? 0.35 + Math.random() * 0.55 : 0.45 + Math.random() * 0.4,
        kind,
        shimmerPhase: Math.random() * Math.PI * 2,
      };
    };

    const particles: Particle[] = [];
    const baseCount = variant === 'shower' ? 0 : density;
    for (let i = 0; i < baseCount; i++) {
      particles.push(createParticle(false, false));
    }

    if (burstKey > 0) {
      const burstCount = variant === 'shower' ? 68 : 48;
      for (let i = 0; i < burstCount; i++) {
        particles.push(createParticle(true, true));
      }
    }

    let time = 0;
    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.shimmerPhase += 0.04;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        if (variant === 'shower') {
          p.vy += 0.018;
          p.vx *= 0.992;
          p.x += p.vx + Math.sin(time * 2 + p.shimmerPhase) * 0.55;
          p.y += p.vy;
          p.opacity -= 0.0028;
          if (p.opacity <= 0.01 || p.y > height + 40) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          p.x += p.vx + Math.sin(time * 0.9 + p.shimmerPhase) * 0.35;
          p.y += p.vy;

          if (p.kind === 'gold') {
            if (p.y < -20) {
              p.y = height + 15;
              p.x = Math.random() * width;
            }
          } else if (p.y > height + 30) {
            p.y = -20;
            p.x = Math.random() * width;
          }

          if (p.x < -30) p.x = width + 25;
          if (p.x > width + 30) p.x = -25;
        }

        const palette = PETAL_COLORS[p.kind];
        const color = palette[i % palette.length];

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'gold') {
          const pulse = 0.65 + Math.sin(p.shimmerPhase * 1.5) * 0.35;
          ctx.globalAlpha = Math.max(0, p.opacity * pulse);
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.2);
          grad.addColorStop(0, '#FFF8E6');
          grad.addColorStop(0.45, color);
          grad.addColorStop(1, 'rgba(210, 174, 105, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 3D tumbling flower petal silhouette with highlight shading
          const scaleY = 0.35 + Math.abs(Math.cos(p.tilt)) * 0.65;
          ctx.scale(1, scaleY);
          ctx.globalAlpha = Math.max(0, p.opacity);

          const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
          grad.addColorStop(0, color);
          grad.addColorStop(1, p.kind === 'rose' ? '#581224' : '#9E4D10');
          ctx.fillStyle = grad;

          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.65, p.size * 0.85, p.size * 0.7, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.7, -p.size * 0.9, -p.size * 0.65, 0, -p.size);
          ctx.closePath();
          ctx.fill();

          // Subtle specular sheen
          ctx.fillStyle = 'rgba(255, 243, 222, 0.22)';
          ctx.beginPath();
          ctx.ellipse(-p.size * 0.2, -p.size * 0.25, p.size * 0.25, p.size * 0.45, 0.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant, density, burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
