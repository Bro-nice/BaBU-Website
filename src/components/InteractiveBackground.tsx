import React, { useEffect, useRef } from "react";

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

interface HarmonicRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let tick = 0;
    let scrollY = window.scrollY || 0;

    const setCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isHovered: false,
      radius: 220,
    };

    const moteCount = Math.min(Math.floor((width * height) / 42000), 28);
    const motes: AmbientMote[] = [];
    const ripples: HarmonicRipple[] = [];

    for (let i = 0; i < moteCount; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.4 + 0.9,
        alpha: 0.18 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovered = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.isHovered = true;
      }
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    const handleClick = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 130,
        alpha: 0.28,
      });
      if (ripples.length > 4) ripples.shift();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);
    window.addEventListener("resize", setCanvasSize);

    const drawSubtleHorizons = () => {
      ctx.save();
      const parallaxX = (mouse.x - width / 2) * 0.012;
      const parallaxY = (mouse.y - height / 2) * 0.012;
      const scrollShift = scrollY * 0.05;

      for (let band = 0; band < 2; band++) {
        const baseY =
          height * (0.34 + band * 0.34) -
          (scrollShift % (height * 0.4)) * 0.2 +
          parallaxY * (band + 1) * 0.35;
        ctx.strokeStyle = "rgba(196, 181, 253, 0.075)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = -40; x <= width + 40; x += 56) {
          const wave =
            Math.sin(x * 0.0032 + tick * 0.003 + band * 1.8 + scrollY * 0.0008) *
            24;
          const y = baseY + wave;
          if (x === -40) ctx.moveTo(x + parallaxX, y);
          else ctx.lineTo(x + parallaxX, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      tick += 1;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      drawSubtleHorizons();

      // Soft minimalist lavender cursor glow
      if (mouse.isHovered && !prefersReducedMotion) {
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        glow.addColorStop(0, "rgba(167, 139, 250, 0.1)");
        glow.addColorStop(0.55, "rgba(124, 92, 224, 0.035)");
        glow.addColorStop(1, "rgba(11, 8, 22, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate harmonic click ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 2.4;
        rip.alpha *= 0.955;

        ctx.save();
        ctx.strokeStyle = `rgba(196, 181, 253, ${rip.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        if (rip.radius >= rip.maxRadius || rip.alpha < 0.01) {
          ripples.splice(r, 1);
        }
      }

      // Quiet drifting motes
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;

          if (m.x < -10) m.x = width + 10;
          else if (m.x > width + 10) m.x = -10;
          if (m.y < -10) m.y = height + 10;
          else if (m.y > height + 10) m.y = -10;
        }

        const pulse = Math.sin(tick * 0.025 + m.phase) * 0.06;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 181, 253, ${Math.max(0.08, m.alpha + pulse)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("resize", setCanvasSize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-90"
    />
  );
};
