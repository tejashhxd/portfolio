import { useEffect, useRef, useState } from 'react';

interface ParticleSphereProps {
  motionPaused: boolean;
}

const QUERIES = ['FLEET', 'CARDIA', 'KRISHI', 'PREDAY', 'MERN', 'FLASK'];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function generateFibonacciSphere(count: number): Point3D[] {
  const pts: Point3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  return pts;
}

const SPHERE_POINTS = generateFibonacciSphere(240);

export function ParticleSphere({ motionPaused }: ParticleSphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [queryIndex, setQueryIndex] = useState(0);

  // Cycle active query every 2.4s unless motion is paused
  useEffect(() => {
    if (motionPaused) return;
    const id = window.setInterval(() => {
      setQueryIndex((prev) => (prev + 1) % QUERIES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [motionPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let angleY = 0.4;
    let angleX = 0.2;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const vw = window.innerWidth;
      const size = vw < 480 ? Math.min(vw - 48, 250) : vw < 1024 ? 290 : 320;
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.41;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Deterministic subset of "matched" nodes per query
      const activeStride = 19 + queryIndex * 7;

      const projected = SPHERE_POINTS.map((p, idx) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.4 / (2.4 - z2 * 0.6);
        return {
          sx: cx + x1 * r * perspective,
          sy: cy + y2 * r * perspective,
          z: z2,
          matched: (idx + queryIndex * 11) % activeStride === 0 && z2 > -0.1,
        };
      });

      // Draw dotted ray lines from center search pill to matched nodes
      ctx.save();
      ctx.setLineDash([2, 4]);
      ctx.lineWidth = 1;
      for (const pt of projected) {
        if (!pt.matched) continue;
        ctx.strokeStyle = 'rgba(114, 245, 216, 0.55)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pt.sx, pt.sy);
        ctx.stroke();
      }
      ctx.restore();

      // Draw sphere dots sorted back-to-front
      projected.sort((a, b) => a.z - b.z);
      for (const pt of projected) {
        const alpha = Math.max(0.14, (pt.z + 1) * 0.45);
        if (pt.matched) {
          ctx.fillStyle = '#FFF06C';
          ctx.fillRect(pt.sx - 2.5, pt.sy - 2.5, 5, 5);
        } else {
          ctx.fillStyle = `rgba(173, 172, 166, ${alpha.toFixed(2)})`;
          ctx.fillRect(pt.sx - 1.2, pt.sy - 1.2, 2.4, 2.4);
        }
      }

      ctx.restore();

      if (!motionPaused) {
        angleY += 0.0045;
        angleX += 0.0012;
        animId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [motionPaused, queryIndex]);

  return (
    <div className="relative flex items-center justify-center">
      <canvas ref={canvasRef} className="block" />
      {/* Center dark search pill inside the sphere (signature indx.co look) */}
      <div className="pointer-events-none absolute flex items-center gap-2 border border-[#58575B] bg-[#1C1C20]/95 px-3 py-1 font-mono text-xs tracking-wider text-[#FBFBF8] shadow-[3px_3px_0_#0A0A0C]">
        <span className="h-1.5 w-1.5 bg-[#72F5D8]" />
        <span>{QUERIES[queryIndex]}</span>
        <span className="animate-pulse text-[#FFF06C]">_</span>
      </div>
    </div>
  );
}
