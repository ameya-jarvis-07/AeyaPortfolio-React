import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interface Particle {
      x: number;
      y: number;
      r: number;
      baseOpacity: number;
      speedY: number;
      phase: number;
    }

    const particles: Particle[] = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height * (0.55 + Math.random() * 0.13),
        r: Math.random() * 0.7 + 0.1,
        baseOpacity: Math.random() * 0.45 + 0.08,
        speedY: -(Math.random() * 0.22 + 0.05),
        phase: Math.random() * Math.PI * 2,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.phase += 0.012;

        if (p.y < canvas.height * 0.44) {
          p.y = canvas.height * (0.55 + Math.random() * 0.13);
        }

        let heightFactor = 1;
        if (p.y < canvas.height * 0.5) {
          heightFactor = 1;
        } else if (p.y < canvas.height * 0.6) {
          heightFactor = 1 - (p.y - canvas.height * 0.5) / (canvas.height * 0.1);
        }

        const opacity = p.baseOpacity * (0.65 + 0.35 * Math.sin(p.phase)) * heightFactor;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(p.x - p.r * 2.2, p.y - p.r * 2.2, p.r * 4.4, p.r * 4.4);
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
}
