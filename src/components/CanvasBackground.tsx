"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const mouse = { x: null as number | null, y: null as number | null, radius: 180 };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseRadius: number;
      colorBase: string;
      baseAlpha: number;

      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        // Slow aesthetic drift
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.baseRadius = Math.random() * 1.5 + 0.8;
        
        // Curated accent colors (cyan, purple, pink, dark navy)
        const rand = Math.random();
        if (rand < 0.4) {
          this.colorBase = "rgba(0, 243, 255, ";
          this.baseAlpha = 0.4;
        } else if (rand < 0.7) {
          this.colorBase = "rgba(157, 78, 221, ";
          this.baseAlpha = 0.4;
        } else if (rand < 0.9) {
          this.colorBase = "rgba(255, 0, 127, ";
          this.baseAlpha = 0.4;
        } else {
          this.colorBase = "rgba(0, 114, 255, ";
          this.baseAlpha = 0.3;
        }
      }

      update(w: number, h: number) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > w) this.vx = -this.vx;
        if (this.y < 0 || this.y > h) this.vy = -this.vy;
      }

      draw(c: CanvasRenderingContext2D, w: number, h: number) {
        const dx = this.x - w / 2;
        const dy = this.y - h / 2;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        let opacityMultiplier = 1;
        // Smoothly fade out particles closer to the center (within 350px)
        const fadeRadius = 350;
        if (dist < fadeRadius) {
          opacityMultiplier = 0.15 + 0.85 * (dist / fadeRadius);
        }

        c.beginPath();
        c.arc(this.x, this.y, this.baseRadius * opacityMultiplier, 0, Math.PI * 2);
        c.fillStyle = this.colorBase + (this.baseAlpha * opacityMultiplier).toFixed(3) + ")";
        c.fill();
      }
    }

    const init = () => {
      if (!canvas) return;
      const w = (canvas.width = window.innerWidth);
      const h = (canvas.height = window.innerHeight);

      // Limit particle count on mobile screens
      const particleDensity = w < 768 ? 35 : 100;
      particles = [];
      for (let i = 0; i < particleDensity; i++) {
        particles.push(new Particle(w, h));
      }
    };

    const animate = () => {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;

      // Clear with slight trailing opacity for motion blur effect
      ctx.fillStyle = "rgba(5, 8, 22, 0.15)";
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p) => {
        p.update(w, h);
        p.draw(ctx, w, h);
      });

      // Connect particles together and with the mouse
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Connect to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 243, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to other nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = w < 768 ? 70 : 110;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Mix particle colors or use accent cyan
            ctx.strokeStyle = `rgba(0, 243, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] opacity-65"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
