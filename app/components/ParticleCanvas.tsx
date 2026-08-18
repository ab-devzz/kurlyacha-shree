"use client";

import { useEffect, useRef } from "react";

interface ParticleCanvasProps {
  theme: "dark" | "light";
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  baseAlpha: number;
  alpha: number;
  alphaSpeed: number;
  pulsePhase: number;
}

export default function ParticleCanvas({ theme }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse/Touch pointer coordinates
    const pointer = {
      x: -1000,
      y: -1000,
      radius: 120,
    };

    const darkPalette = [
      "rgba(251, 191, 36, ",  // Gold
      "rgba(245, 158, 11, ",  // Amber
      "rgba(244, 63, 94, ",   // Rose
      "rgba(234, 88, 12, ",   // Saffron
      "rgba(253, 230, 138, ", // Light Yellow
    ];

    const lightPalette = [
      "rgba(217, 119, 6, ",   // Deep Amber
      "rgba(190, 24, 93, ",   // Deep Rose
      "rgba(225, 29, 72, ",   // Crimson
      "rgba(180, 83, 9, ",    // Saffron Gold
      "rgba(245, 158, 11, ",  // Warm Gold
    ];

    const palette = theme === "dark" ? darkPalette : lightPalette;

    // Create particles based on screen width (fewer on mobile for 60fps performance)
    const particleCount = Math.min(65, Math.floor(width / 22));
    const particles: Particle[] = [];

    const createParticle = (x?: number, y?: number): Particle => {
      const px = x !== undefined ? x : Math.random() * width;
      const py = y !== undefined ? y : Math.random() * height;
      const radius = Math.random() * 2.5 + 0.8;
      const baseAlpha = Math.random() * 0.45 + 0.25;

      return {
        x: px,
        y: py,
        originX: px,
        originY: py,
        radius,
        color: palette[Math.floor(Math.random() * palette.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.6 + 0.2), // gentle upward float
        baseAlpha,
        alpha: baseAlpha,
        alphaSpeed: Math.random() * 0.02 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if ("touches" in e) {
        if (e.touches.length > 0) {
          pointer.x = e.touches[0].clientX;
          pointer.y = e.touches[0].clientY;
        }
      } else {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
    };

    const handlePointerLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    // Spawn sparkles on click / tap
    const handleClick = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;

      if (clientX === undefined || clientY === undefined) return;

      for (let i = 0; i < 8; i++) {
        const p = createParticle(clientX, clientY);
        p.vx = (Math.random() - 0.5) * 3;
        p.vy = (Math.random() - 0.5) * 3;
        p.radius = Math.random() * 3 + 1.5;
        p.baseAlpha = 0.9;
        particles.push(p);
        if (particles.length > particleCount + 20) {
          particles.shift();
        }
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("click", handleClick);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Sine wave gentle wobble
        p.x += Math.sin(p.pulsePhase) * 0.25;
        p.pulsePhase += 0.02;

        // Interactive mouse push effect
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < pointer.radius) {
          const force = (1 - dist / pointer.radius) * 1.8;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 2;
          p.y -= Math.sin(angle) * force * 2;
        }

        // Shimmer / pulse alpha
        p.alpha = p.baseAlpha + Math.sin(p.pulsePhase * 2) * 0.15;

        // Wrap around boundaries
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0.05, Math.min(1, p.alpha))})`;
        ctx.shadowBlur = theme === "dark" ? 8 : 4;
        ctx.shadowColor = theme === "dark" ? "rgba(251, 191, 36, 0.6)" : "rgba(225, 29, 72, 0.4)";
        ctx.fill();
        ctx.shadowBlur = 0; // reset for performance
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("click", handleClick);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: theme === "dark" ? 0.85 : 0.65 }}
    />
  );
}
