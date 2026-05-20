import { useEffect, useRef, useState } from 'react';

const SPRING = 0.055;
const FRICTION = 0.82;
const REPEL_RADIUS = 110;
const REPEL_STRENGTH = 10;

interface Particle {
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  phase: number;
  settled: boolean;
}

export default function ParticleTitle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cursor, setCursor] = useState({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    async function init() {
      try {
        await document.fonts.load("italic 80px 'Instrument Serif'");
      } catch {}

      canvas.width = canvas.offsetWidth;
      canvas.height = 230;

      const fontSize = Math.min(canvas.width * 0.086, 90);
      const leading = fontSize * 1.08;
      const offsetCanvas = document.createElement('canvas');
      offsetCanvas.width = canvas.width;
      offsetCanvas.height = canvas.height;

      const offsetCtx = offsetCanvas.getContext('2d')!;
      offsetCtx.fillStyle = 'white';
      offsetCtx.font = `italic ${fontSize}px 'Instrument Serif'`;
      offsetCtx.textAlign = 'center';
      offsetCtx.textBaseline = 'middle';

      const line1 = 'AI & Data Science';
      const line2 = 'Engineer';
      offsetCtx.fillText(line1, canvas.width / 2, canvas.height / 2 - leading * 0.5);
      offsetCtx.fillText(line2, canvas.width / 2, canvas.height / 2 + leading * 0.5);

      const imageData = offsetCtx.getImageData(0, 0, offsetCanvas.width, offsetCanvas.height);
      const data = imageData.data;

      particles = [];
      for (let i = 0; i < data.length; i += 4 * 9) {
        if (data[i + 3] > 100) {
          const idx = i / 4;
          const x = (idx % canvas.width);
          const y = Math.floor(idx / canvas.width);

          particles.push({
            tx: x,
            ty: y,
            x: Math.random() * canvas.width,
            y: Math.random() < 0.5 ? -50 : canvas.height + 50,
            vx: 0,
            vy: 0,
            r: Math.random() * 0.85 + 0.45,
            opacity: 0,
            phase: 0,
            settled: false,
          });
        }
      }

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          if (!p.settled) {
            const dx = p.tx - p.x;
            const dy = p.ty - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            let accelX = dx * SPRING;
            let accelY = dy * SPRING;

            const cursorDx = p.x - cursor.x;
            const cursorDy = p.y - cursor.y;
            const cursorDist = Math.sqrt(cursorDx * cursorDx + cursorDy * cursorDy);

            if (cursorDist < REPEL_RADIUS) {
              const repelFactor = (REPEL_RADIUS - cursorDist) / REPEL_RADIUS;
              accelX += (cursorDx / (cursorDist + 1)) * REPEL_STRENGTH * repelFactor;
              accelY += (cursorDy / (cursorDist + 1)) * REPEL_STRENGTH * repelFactor;
            }

            p.vx = (p.vx + accelX) * FRICTION;
            p.vy = (p.vy + accelY) * FRICTION;
            p.x += p.vx;
            p.y += p.vy;

            if (dist < 2 && Math.abs(p.vx) < 0.1 && Math.abs(p.vy) < 0.1) {
              p.settled = true;
            }
          } else {
            p.phase += 0.008;
            p.x = p.tx + Math.sin(p.phase) * 0.5;
            p.y = p.ty + Math.cos(p.phase * 0.7) * 0.3;
          }

          p.opacity = Math.min(p.opacity + 0.022, 1);

          const dist = Math.sqrt(Math.pow(cursor.x - p.x, 2) + Math.pow(cursor.y - p.y, 2));
          const nearFactor = Math.max(0, 1 - dist / REPEL_RADIUS);

          if (nearFactor > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${nearFactor * 0.3})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });

        animationFrameId = requestAnimationFrame(animate);
      }

      animate();
    }

    init();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      setCursor({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handleMouseLeave = () => {
      setCursor({ x: -9999, y: -9999 });
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '230px',
        cursor: 'none',
        background: 'transparent',
        display: 'block',
      }}
    />
  );
}
