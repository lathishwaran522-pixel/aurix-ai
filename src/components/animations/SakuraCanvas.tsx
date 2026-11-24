import React, { useEffect, useRef } from 'react';

interface SakuraCanvasProps {
  quality?: 'low' | 'standard' | 'high';
  reducedMotion?: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  opacity: number;
  color: string;
  depth: number; // 0: background, 1: foreground
}

export const SakuraCanvas: React.FC<SakuraCanvasProps> = ({
  quality = 'standard',
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle count based on quality
    const petalCounts = { low: 28, standard: 75, high: 140 };
    const count = petalCounts[quality] || 75;

    const colors = [
      'rgba(255, 183, 201, ', // Main sakura pink #FFB7C9
      'rgba(255, 204, 218, ', // Soft bright petal
      'rgba(244, 143, 177, ', // Deeper rose petal
      'rgba(234, 242, 255, ', // White-pink shimmer petal
    ];

    const createPetal = (initialY = -20): Petal => {
      const depth = Math.random();
      const baseSize = depth > 0.7 ? 11 + Math.random() * 6 : 5 + Math.random() * 5;
      return {
        x: Math.random() * width,
        y: initialY === -20 ? Math.random() * height : initialY,
        size: baseSize,
        speedY: (0.6 + Math.random() * 1.4) * (0.8 + depth * 0.5),
        speedX: -0.4 + Math.random() * 0.8,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.2,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.02 + Math.random() * 0.03,
        opacity: (0.35 + depth * 0.55) * (0.7 + Math.random() * 0.3),
        color: colors[Math.floor(Math.random() * colors.length)],
        depth,
      };
    };

    const petals: Petal[] = Array.from({ length: count }, () => createPetal());
    let windTime = 0;

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.scale(1, Math.sin(p.flip));

      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.7,
        -p.size * 0.8,
        p.size * 0.9,
        p.size * 0.4,
        0,
        p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.9,
        p.size * 0.4,
        -p.size * 0.7,
        -p.size * 0.8,
        0,
        -p.size
      );

      ctx.fillStyle = `${p.color}${p.opacity})`;
      ctx.fill();

      // Subtle petal vein highlight for foreground petals
      if (p.depth > 0.6) {
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.8);
        ctx.lineTo(0, p.size * 0.7);
        ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity * 0.4})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      windTime += 0.008;
      const windForce = Math.sin(windTime) * 0.65;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + windForce * (0.8 + p.depth * 0.4);
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        drawPetal(p);

        // Respawn if out of viewport
        if (p.y > height + 20 || p.x < -30 || p.x > width + 30) {
          petals[i] = createPetal(-15);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [quality, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 select-none"
      style={{ opacity: 0.9 }}
      aria-hidden="true"
    />
  );
};
