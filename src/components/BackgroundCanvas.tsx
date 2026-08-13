import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  type: 'ember' | 'mist' | 'rain';
}

export const BackgroundCanvas: React.FC<{ isRainActive: boolean }> = ({ isRainActive }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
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

    // Generate Ember and Mist particles
    const particles: Particle[] = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 0.8,
        speedY: -(Math.random() * 0.4 + 0.1),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.7 + 0.2,
        maxOpacity: Math.random() * 0.6 + 0.3,
        type: Math.random() > 0.3 ? 'ember' : 'mist'
      });
    }

    // Rain droplets array
    const rainDrops: { x: number; y: number; length: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      rainDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 18 + 10,
        speed: Math.random() * 8 + 6,
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Embers & Mist
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        if (p.type === 'ember') {
          ctx.fillStyle = `rgba(245, 158, 11, ${p.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#f59e0b';
        } else {
          ctx.fillStyle = `rgba(251, 191, 36, ${p.opacity * 0.25})`;
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#fbbf24';
        }
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Render Rain if active or background subtle rain
      if (isRainActive) {
        ctx.strokeStyle = 'rgba(217, 249, 157, 0.25)';
        ctx.lineWidth = 1.2;
        rainDrops.forEach((drop) => {
          drop.y += drop.speed;
          drop.x += drop.speed * 0.1;
          if (drop.y > height) {
            drop.y = -20;
            drop.x = Math.random() * width;
          }
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 2, drop.y + drop.length);
          ctx.stroke();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isRainActive]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 w-full h-full opacity-80"
    />
  );
};
