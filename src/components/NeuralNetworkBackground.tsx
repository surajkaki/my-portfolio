import { useEffect, useRef } from 'react';

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  pulse: number;
};

const NeuralNetworkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // PERF: Keep device pixel ratio at 1 to reduce fill cost
    const DPR = 1; // Math.min(window.devicePixelRatio || 1, 1.25);

    let animationId = 0;
    let lastTime = 0;
    const targetFPS = 50;
    const frameInterval = 1000 / targetFPS;

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // CONFIG (balanced for performance)
    const area = () => window.innerWidth * window.innerHeight;
    const computeCounts = () => {
      const a = area();
      const count = Math.min(120, Math.max(40, Math.floor(a / 26000)));
      // increase link distance cap so lines can be bolder and span more area on large screens
      const linkDist = Math.min(260, Math.max(120, Math.sqrt(a) / 18));
      return { count, linkDist };
    };

    let { count, linkDist } = computeCounts();
    let cellSize = linkDist;

    let nodes: Node[] = [];
    const initNodes = () => {
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.6,
  vy: (Math.random() - 0.5) * 0.6,
  // larger node radii for a bolder look
  r: Math.random() * 3.5 + 2.5,
  // lower alpha so nodes are less bright
  color: Math.random() < 0.5 ? 'rgba(59,130,246,0.42)' : 'rgba(16,185,129,0.42)',
        pulse: 0
      }));
    };

    initNodes();

    // Mouse interaction (subtle)
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => { mouse.active = false; };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    // Spatial grid for O(n) neighbor queries
    type Grid = Record<string, number[]>;
    const keyFor = (i: number, j: number) => `${i},${j}`;

    const rebuildGrid = (): Grid => {
      const grid: Grid = {};
      for (let idx = 0; idx < nodes.length; idx++) {
        const n = nodes[idx];
        const gi = Math.floor(n.x / cellSize);
        const gj = Math.floor(n.y / cellSize);
        const key = keyFor(gi, gj);
        (grid[key] ||= []).push(idx);
      }
      return grid;
    };

    const animate = (time: number) => {
      animationId = requestAnimationFrame(animate);
      if (time - lastTime < frameInterval) return;
      lastTime = time;

      // Recompute counts if viewport changed significantly (rare)
      const { count: newCount, linkDist: newLinkDist } = computeCounts();
      if (newCount !== count || Math.abs(newLinkDist - linkDist) > 5) {
        count = newCount;
        linkDist = newLinkDist;
        cellSize = linkDist;
        initNodes();
      }

      const w = window.innerWidth;
      const h = window.innerHeight;

      // Fade previous frame (transparent canvas, no page tint)
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; // slightly faster fade for less trail persistence
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Update positions with mild random drift
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (Math.random() < 0.002) {
          n.vx += (Math.random() - 0.5) * 0.04;
          n.vy += (Math.random() - 0.5) * 0.04;
        }
        // Speed cap
        const sp = Math.hypot(n.vx, n.vy);
        const maxSp = 0.55;
        if (sp > maxSp) {
          n.vx = (n.vx / sp) * maxSp;
          n.vy = (n.vy / sp) * maxSp;
        }
        // Bounce
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.max(0, Math.min(w, n.x));
        n.y = Math.max(0, Math.min(h, n.y));
      }

      // Rebuild spatial grid
      const grid = rebuildGrid();

  // Draw links (limit per node)
  const maxLinksPerNode = 5;
  // base line width toned down
  ctx.lineWidth = 1.0;
  // softer shadow blur to reduce vibrancy
  ctx.shadowBlur = 6;
      for (let idx = 0; idx < nodes.length; idx++) {
        const a = nodes[idx];
        const gi = Math.floor(a.x / cellSize);
        const gj = Math.floor(a.y / cellSize);
        let links = 0;

        for (let di = -1; di <= 1; di++) {
          for (let dj = -1; dj <= 1; dj++) {
            const key = keyFor(gi + di, gj + dj);
            const bucket = grid[key];
            if (!bucket) continue;
            for (const jdx of bucket) {
              if (jdx <= idx) continue;
              const b = nodes[jdx];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const d = dx * dx + dy * dy;
              if (d < linkDist * linkDist) {
                const dist = Math.sqrt(d);
                const alpha = 1 - dist / linkDist;
                // Stronger neon gradient with cyan -> magenta mix
                const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
                // reduced alpha stops for subtler lines
                grad.addColorStop(0, `rgba(16,185,129, ${0.28 * alpha})`);
                grad.addColorStop(0.5, `rgba(59,130,246, ${0.24 * alpha})`);
                grad.addColorStop(1, `rgba(168,85,247, ${0.20 * alpha})`);
                ctx.strokeStyle = grad;
                ctx.shadowColor = `rgba(59,130,246, ${0.12 * alpha})`;
                // slightly vary line width but keep overall thinner
                ctx.lineWidth = 1.0 * (0.7 + 0.6 * alpha);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
                links++;
                if (links >= maxLinksPerNode) break;
              }
            }
            if (links >= maxLinksPerNode) break;
          }
          if (links >= maxLinksPerNode) break;
        }
      }

      // Draw nodes (no additive composite) with pulse effect
      ctx.globalCompositeOperation = 'source-over';
      for (const n of nodes) {
  const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
  const hover = mouse.active ? Math.max(0, 1 - dm / 260) : 0.12;

  // occasional spontaneous pulse (simulate firing)
  if (Math.random() < 0.003) n.pulse = 1.0;
  n.pulse *= 0.88; // decay

  const pulseBoost = n.pulse * 6.0;
  const drawR = n.r + hover * 2.4 + pulseBoost;
  // filled core
  ctx.beginPath();
  ctx.arc(n.x, n.y, drawR, 0, Math.PI * 2);
  ctx.fillStyle = n.color;
  ctx.shadowBlur = 20 + n.pulse * 30;
  ctx.shadowColor = n.color;
  ctx.fill();
  // outer soft ring for extra glow
  ctx.beginPath();
  ctx.arc(n.x, n.y, drawR + 3, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255,255,255, ${0.02 + 0.18 * n.pulse})`;
  ctx.lineWidth = 2 + n.pulse * 4;
  ctx.globalAlpha = 0.9;
  ctx.stroke();
  ctx.globalAlpha = 1;
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

export default NeuralNetworkBackground;
