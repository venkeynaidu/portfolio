"use client";

import { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  hue: "red" | "amber" | "cream";
  alpha: number;
}

/**
 * Lightweight 3D perspective particle & safelight bokeh engine.
 * Projects darkroom dust motes and subtle glowing safelight orbs in (x, y, z) depth space.
 */
export function Darkroom3DParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect reduced motion preference
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 2;
      mouseY = (e.clientY / height - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const count = width < 768 ? 26 : 48;
    const focalLength = 420;
    const maxDepth = 900;

    const particles: Particle3D[] = Array.from({ length: count }, (_, idx) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * maxDepth + 80,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.3,
      vz: -0.35 - Math.random() * 0.45,
      size: idx % 5 === 0 ? 5.5 + Math.random() * 4 : 1.5 + Math.random() * 2.2,
      hue: idx % 6 === 0 ? "amber" : idx % 9 === 0 ? "cream" : "red",
      alpha: idx % 5 === 0 ? 0.16 : 0.35,
    }));

    let scrollOffset = window.scrollY;
    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + mouseX * 26;
      const cy = height / 2 + mouseY * 18;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.z < 50) {
          p.z = maxDepth;
          p.x = (Math.random() - 0.5) * width * 1.4;
          p.y = (Math.random() - 0.5) * height * 1.4;
        }
        if (p.y < -height * 0.8) p.y = height * 0.8;

        const scale = focalLength / p.z;
        const parallaxY = ((scrollOffset * 0.14 * scale) % height) * 0.25;
        const sx = cx + p.x * scale;
        const sy = cy + (p.y - parallaxY) * scale;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          continue;
        }

        const radius = Math.max(0.6, p.size * scale);
        const depthOpacity = Math.min(1, (1 - p.z / maxDepth) * 1.4) * p.alpha;

        const color =
          p.hue === "amber"
            ? `rgba(245, 158, 11, ${depthOpacity})`
            : p.hue === "cream"
              ? `rgba(250, 246, 239, ${depthOpacity * 0.7})`
              : `rgba(239, 68, 68, ${depthOpacity})`;

        if (p.size > 4) {
          // Soft darkroom bokeh glow
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 2.6);
          grad.addColorStop(0, color);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] opacity-85"
    />
  );
}
