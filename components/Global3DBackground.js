import { useEffect, useRef } from "react";

export default function Global3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;
    let lastDraw = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let nodes = [];

    // A normalized icosahedron forms the rotating wireframe core.
    const rawVertices = [
      [-1, 1.618, 0], [1, 1.618, 0], [-1, -1.618, 0], [1, -1.618, 0],
      [0, -1, 1.618], [0, 1, 1.618], [0, -1, -1.618], [0, 1, -1.618],
      [1.618, 0, -1], [1.618, 0, 1], [-1.618, 0, -1], [-1.618, 0, 1],
    ];
    const coreVertices = rawVertices.map(([x, y, z]) => {
      const length = Math.hypot(x, y, z);
      return { x: x / length, y: y / length, z: z / length };
    });
    const coreEdges = [];
    coreVertices.forEach((a, i) => {
      for (let j = i + 1; j < coreVertices.length; j += 1) {
        const b = coreVertices[j];
        if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 1.12) {
          coreEdges.push([i, j]);
        }
      }
    });

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width || window.innerWidth);
      height = Math.max(1, bounds.height || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(112, Math.max(48, Math.round(width / (coarsePointer ? 14 : 11))));
      nodes = Array.from({ length: count }, (_, index) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 1.05 + Math.random() * 1.65;
        return {
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.sin(phi) * Math.sin(theta),
          z: radius * Math.cos(phi),
          phase: Math.random() * Math.PI * 2,
          speed: 0.12 + Math.random() * 0.28,
          warm: index % 11 === 0,
        };
      });
    };

    const onPointerMove = (event) => {
      if (coarsePointer) return;
      targetX = (event.clientX / Math.max(1, width) - 0.5) * 0.8;
      targetY = (event.clientY / Math.max(1, height) - 0.5) * 0.6;
    };
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / maxScroll;
    };

    const project = (point, angle, scale, cx, cy, perspective = 4.8) => {
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(angle * 0.72);
      const sinX = Math.sin(angle * 0.72);
      const x1 = point.x * cosY - point.z * sinY;
      const z1 = point.x * sinY + point.z * cosY;
      const y1 = point.y * cosX - z1 * sinX;
      const z2 = point.y * sinX + z1 * cosX;
      const depth = perspective / (perspective + z2 + 2.15);
      return {
        x: cx + (x1 + pointerX * 0.15) * scale * depth,
        y: cy + (y1 + pointerY * 0.15) * scale * depth,
        depth,
      };
    };

    const draw = (timestamp = 0) => {
      // Cap drawing to ~40fps to keep the page responsive while scrolling.
      if (!reduceMotion && timestamp - lastDraw < 24) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      lastDraw = timestamp;
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      ctx.clearRect(0, 0, width, height);

      const styles = getComputedStyle(document.body);
      const accent = styles.getPropertyValue("--accent").trim() || "#f59e0b";
      const secondary = styles.getPropertyValue("--accent-strong").trim() || "#fb923c";
      const warm = styles.getPropertyValue("--accent-warm").trim() || "#fbbf24";
      const isLight = document.body.classList.contains("light");
      const centerX = width * (width > 780 ? 0.72 : 0.55);
      const centerY = height * (width > 780 ? 0.49 : 0.38);
      const baseScale = Math.min(width, height) * (width > 780 ? 0.34 : 0.24);
      const scale = baseScale * (1 + scrollFactor * 0.1);
      const angle = (reduceMotion ? 0.42 : timestamp * 0.00022) + scrollFactor * 0.8;

      const projectedNodes = nodes.map((node) => {
        const drift = reduceMotion ? 0 : timestamp * 0.00012 * node.speed;
        const wobble = Math.sin(drift + node.phase) * 0.07;
        return {
          ...project({ x: node.x + wobble, y: node.y + wobble * 0.7, z: node.z }, angle * 0.55, scale * 1.48, centerX, centerY),
          warm: node.warm,
        };
      });

      const maxDistance = Math.min(145, width * 0.15);
      for (let i = 0; i < projectedNodes.length; i += 1) {
        for (let j = i + 1; j < projectedNodes.length; j += 1) {
          const a = projectedNodes[i];
          const b = projectedNodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance >= maxDistance) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = a.warm || b.warm ? secondary : accent;
          ctx.globalAlpha = (1 - distance / maxDistance) * (isLight ? 0.13 : 0.25) * Math.min(a.depth, b.depth) * 2;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      const coreScale = baseScale * 0.67;
      const core = coreVertices.map((point) => project(point, angle, coreScale, centerX, centerY, 4.5));
      coreEdges.forEach(([from, to], index) => {
        const a = core[from];
        const b = core[to];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = index % 4 === 0 ? warm : secondary;
        ctx.globalAlpha = isLight ? 0.42 : 0.72;
        ctx.lineWidth = index % 4 === 0 ? 1.2 : 0.85;
        ctx.stroke();
      });
      core.forEach((point, index) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, index % 3 === 0 ? 2 : 1.4, 0, Math.PI * 2);
        ctx.fillStyle = index % 4 === 0 ? warm : accent;
        ctx.globalAlpha = 0.9;
        ctx.fill();
      });

      projectedNodes.forEach((point) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.warm ? 2 : 1.25, 0, Math.PI * 2);
        ctx.fillStyle = point.warm ? warm : accent;
        ctx.globalAlpha = point.warm ? 0.95 : 0.68;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (!reduceMotion) rafId = window.requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (reduceMotion) draw(0);
    else rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="global3DBackground"
      aria-hidden="true"
    />
  );
}
