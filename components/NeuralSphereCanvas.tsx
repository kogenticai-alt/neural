"use client";

import { useEffect, useRef } from "react";

interface BaseNode {
  bx: number;
  by: number;
  bz: number;
  t1x: number;
  t1y: number;
  t1z: number;
  t2x: number;
  t2y: number;
  t2z: number;
  amp: number;
  phase: number;
  speed: number;
  sizeWeight: number;
}

interface Edge {
  a: number;
  b: number;
  isSecondary: boolean;
  weight: number;
}

interface DustParticle {
  bx: number;
  by: number;
  bz: number;
  radial: number;
  phase: number;
  speed: number;
  size: number;
  alpha: number;
}

interface LightPulse {
  edgeIndex: number;
  progress: number;
  speed: number;
  direction: 1 | -1;
}

interface ProjectedNode {
  index: number;
  px: number;
  py: number;
  rz: number;
  depth: number;
  scale: number;
  rim: number;
  sizeWeight: number;
}

function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalize3(x: number, y: number, z: number): [number, number, number] {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function buildTangentBasis(
  nx: number,
  ny: number,
  nz: number
): [[number, number, number], [number, number, number]] {
  const ax = Math.abs(nx) < 0.8 ? 1 : 0;
  const ay = Math.abs(nx) < 0.8 ? 0 : 1;
  const az = 0;

  // t1 = normalize(a x n)
  const c1x = ay * nz - az * ny;
  const c1y = az * nx - ax * nz;
  const c1z = ax * ny - ay * nx;
  const [t1x, t1y, t1z] = normalize3(c1x, c1y, c1z);

  // t2 = n x t1
  const t2x = ny * t1z - nz * t1y;
  const t2y = nz * t1x - nx * t1z;
  const t2z = nx * t1y - ny * t1x;

  return [
    [t1x, t1y, t1z],
    [t2x, t2y, t2z],
  ];
}

function buildSphereData() {
  const rng = createRng(20261207);
  const nodeCount = 110;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const nodes: BaseNode[] = [];

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i + (rng() - 0.5) * 0.28;
    const jY = y + (rng() - 0.5) * 0.08;
    const [bx, by, bz] = normalize3(
      Math.cos(theta) * r,
      jY,
      Math.sin(theta) * r
    );
    const [[t1x, t1y, t1z], [t2x, t2y, t2z]] = buildTangentBasis(bx, by, bz);

    nodes.push({
      bx,
      by,
      bz,
      t1x,
      t1y,
      t1z,
      t2x,
      t2y,
      t2z,
      amp: 0.035 + rng() * 0.03,
      phase: rng() * Math.PI * 2,
      speed: 0.45 + rng() * 0.6,
      sizeWeight: 0.75 + rng() * 0.8,
    });
  }

  const edges: Edge[] = [];
  const primaryEdgeIndices: number[] = [];

  for (let i = 0; i < nodeCount; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodeCount; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.bx - b.bx, a.by - b.by, a.bz - b.bz);

      if (dist <= 0.56) {
        const idx = edges.length;
        edges.push({
          a: i,
          b: j,
          isSecondary: false,
          weight: 0.72 + (1 - dist / 0.56) * 0.38,
        });
        primaryEdgeIndices.push(idx);
      } else if (dist <= 0.72 && rng() < 0.22) {
        edges.push({
          a: i,
          b: j,
          isSecondary: true,
          weight: 0.5 + rng() * 0.25,
        });
      }
    }
  }

  const dust: DustParticle[] = [];
  const dustCount = 170;
  for (let i = 0; i < dustCount; i++) {
    const anchor = nodes[Math.floor(rng() * nodeCount)];
    const angle = rng() * Math.PI * 2;
    const spread = 0.025 + Math.pow(rng(), 1.4) * 0.16;
    const [bx, by, bz] = normalize3(
      anchor.bx +
        anchor.t1x * Math.cos(angle) * spread +
        anchor.t2x * Math.sin(angle) * spread,
      anchor.by +
        anchor.t1y * Math.cos(angle) * spread +
        anchor.t2y * Math.sin(angle) * spread,
      anchor.bz +
        anchor.t1z * Math.cos(angle) * spread +
        anchor.t2z * Math.sin(angle) * spread
    );

    dust.push({
      bx,
      by,
      bz,
      radial: 0.94 + rng() * 0.12,
      phase: rng() * Math.PI * 2,
      speed: 0.9 + rng() * 1.6,
      size: 0.45 + rng() * 0.85,
      alpha: 0.22 + rng() * 0.48,
    });
  }

  const pulses: LightPulse[] = [];
  const pulseCount = Math.min(14, primaryEdgeIndices.length);
  for (let i = 0; i < pulseCount; i++) {
    const pick =
      primaryEdgeIndices[Math.floor(rng() * primaryEdgeIndices.length)];
    pulses.push({
      edgeIndex: pick,
      progress: rng(),
      speed: 0.22 + rng() * 0.24,
      direction: rng() > 0.5 ? 1 : -1,
    });
  }

  return { nodes, edges, dust, pulses, primaryEdgeIndices, rng };
}

export function NeuralSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { nodes, edges, dust, pulses, primaryEdgeIndices, rng } =
      buildSphereData();
    const projected: ProjectedNode[] = Array.from(
      { length: nodes.length },
      (_, index) => ({
        index,
        px: 0,
        py: 0,
        rz: 0,
        depth: 0,
        scale: 1,
        rim: 0,
        sizeWeight: nodes[index].sizeWeight,
      })
    );
    const sortedOrder: ProjectedNode[] = [...projected];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;
    let lastTime = 0;
    let simTime = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const rotatePoint = (
      x: number,
      y: number,
      z: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number
    ): [number, number, number] => {
      // Y-axis rotation
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // X-axis rotation
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      return [x1, y2, z2];
    };

    const drawFrame = (dt: number) => {
      if (width <= 0 || height <= 0) return;

      simTime += dt;
      const damp = Math.min(1, dt * 4.5);
      tiltX += (targetTiltX - tiltX) * damp;
      tiltY += (targetTiltY - tiltY) * damp;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 768;
      const cx = isDesktop ? width * 0.88 : width * 0.82;
      const cy = isDesktop ? height * 0.62 : height * 0.55;
      const radius = isDesktop
        ? Math.max(Math.min(width * 0.44, height * 0.88), 320)
        : Math.max(width * 0.68, 260);
      const fov = radius * 2.75;

      // 1. Warm golden rim glow behind upper-left arc
      const glowX = cx - radius * 0.35;
      const glowY = cy - radius * 0.38;
      const glowRadius = radius * 1.15;
      const arcGlow = ctx.createRadialGradient(
        glowX,
        glowY,
        radius * 0.08,
        glowX,
        glowY,
        glowRadius
      );
      arcGlow.addColorStop(0, "rgba(235, 194, 108, 0.20)");
      arcGlow.addColorStop(0.38, "rgba(219, 180, 101, 0.09)");
      arcGlow.addColorStop(0.75, "rgba(180, 138, 62, 0.025)");
      arcGlow.addColorStop(1, "rgba(17, 30, 53, 0)");
      ctx.fillStyle = arcGlow;
      ctx.beginPath();
      ctx.arc(glowX, glowY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Secondary subtle inner sphere warmth
      const coreGlow = ctx.createRadialGradient(
        cx - radius * 0.12,
        cy - radius * 0.1,
        radius * 0.05,
        cx,
        cy,
        radius * 1.05
      );
      coreGlow.addColorStop(0, "rgba(219, 180, 101, 0.08)");
      coreGlow.addColorStop(0.65, "rgba(219, 180, 101, 0.02)");
      coreGlow.addColorStop(1, "rgba(17, 30, 53, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.05, 0, Math.PI * 2);
      ctx.fill();

      const rotY = simTime * 0.085 + tiltX;
      const rotX = 0.22 + Math.sin(simTime * 0.14) * 0.06 + tiltY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // 2. Project animated nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const angle = simTime * n.speed + n.phase;
        const w1 = Math.sin(angle) * n.amp;
        const w2 = Math.cos(angle * 0.83) * n.amp;
        const [ux, uy, uz] = normalize3(
          n.bx + n.t1x * w1 + n.t2x * w2,
          n.by + n.t1y * w1 + n.t2y * w2,
          n.bz + n.t1z * w1 + n.t2z * w2
        );

        const [rx, ry, rz] = rotatePoint(ux, uy, uz, cosY, sinY, cosX, sinX);
        const worldZ = rz * radius;
        const scale = fov / Math.max(fov * 0.25, fov - worldZ);
        const p = projected[i];
        p.px = cx + rx * radius * scale;
        p.py = cy + ry * radius * scale;
        p.rz = rz;
        p.depth = (rz + 1) * 0.5;
        p.scale = scale;
        p.rim = Math.max(0, 1 - Math.abs(rz) * 1.35);
      }

      // 3. Draw back-hemisphere edges first, then front-hemisphere edges
      ctx.lineCap = "round";

      for (let pass = 0; pass < 2; pass++) {
        const isFrontPass = pass === 1;
        for (let i = 0; i < edges.length; i++) {
          const edge = edges[i];
          const pa = projected[edge.a];
          const pb = projected[edge.b];
          const avgDepth = (pa.depth + pb.depth) * 0.5;

          if (isFrontPass ? avgDepth < 0.45 : avgDepth >= 0.45) {
            continue;
          }

          const avgRim = (pa.rim + pb.rim) * 0.5;
          const secondaryScale = edge.isSecondary ? 0.46 : 1;

          let alpha: number;
          let lineWidth: number;
          if (isFrontPass) {
            alpha =
              (0.14 + (avgDepth - 0.45) * 0.52 + avgRim * 0.22) *
              edge.weight *
              secondaryScale;
            lineWidth =
              (0.55 + (avgDepth - 0.45) * 0.85 + avgRim * 0.25) *
              (edge.isSecondary ? 0.72 : 1);
          } else {
            alpha = (0.045 + avgDepth * 0.22) * edge.weight * secondaryScale;
            lineWidth = 0.5;
          }

          ctx.strokeStyle = `rgba(227, 188, 108, ${Math.min(0.62, alpha).toFixed(3)})`;
          ctx.lineWidth = lineWidth;
          ctx.beginPath();
          ctx.moveTo(pa.px, pa.py);
          ctx.lineTo(pb.px, pb.py);
          ctx.stroke();
        }
      }

      // 4. Advance & draw traveling golden neural light pulses on front-hemisphere edges
      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        if (dt > 0) {
          pulse.progress += pulse.speed * pulse.direction * dt;
          if (pulse.progress > 1 || pulse.progress < 0) {
            if (primaryEdgeIndices.length > 0) {
              pulse.edgeIndex =
                primaryEdgeIndices[
                  Math.floor(rng() * primaryEdgeIndices.length)
                ];
            }
            pulse.direction = rng() > 0.5 ? 1 : -1;
            pulse.progress = pulse.direction === 1 ? 0 : 1;
            pulse.speed = 0.22 + rng() * 0.24;
          }
        }

        const edge = edges[pulse.edgeIndex];
        if (!edge) continue;
        const pa = projected[edge.a];
        const pb = projected[edge.b];
        const avgDepth = (pa.depth + pb.depth) * 0.5;
        if (avgDepth < 0.38) continue;

        const t = Math.max(0, Math.min(1, pulse.progress));
        const hx = pa.px + (pb.px - pa.px) * t;
        const hy = pa.py + (pb.py - pa.py) * t;
        const tailT = Math.max(0, Math.min(1, t - pulse.direction * 0.16));
        const tx = pa.px + (pb.px - pa.px) * tailT;
        const ty = pa.py + (pb.py - pa.py) * tailT;

        const fade = Math.sin(t * Math.PI) * Math.min(1, (avgDepth - 0.35) * 1.8);
        if (fade <= 0.02) continue;

        const tailGrad = ctx.createLinearGradient(tx, ty, hx, hy);
        tailGrad.addColorStop(0, "rgba(255, 244, 210, 0)");
        tailGrad.addColorStop(
          1,
          `rgba(255, 236, 178, ${(0.75 * fade).toFixed(3)})`
        );
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        const sparkGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 7);
        sparkGlow.addColorStop(
          0,
          `rgba(255, 250, 230, ${(0.95 * fade).toFixed(3)})`
        );
        sparkGlow.addColorStop(
          0.45,
          `rgba(242, 204, 122, ${(0.45 * fade).toFixed(3)})`
        );
        sparkGlow.addColorStop(1, "rgba(242, 204, 122, 0)");
        ctx.fillStyle = sparkGlow;
        ctx.beginPath();
        ctx.arc(hx, hy, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Draw subtle orbiting golden micro-dust particles
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const [rx, ry, rz] = rotatePoint(
          d.bx * d.radial,
          d.by * d.radial,
          d.bz * d.radial,
          cosY,
          sinY,
          cosX,
          sinX
        );
        const depth = (rz + 1) * 0.5;
        if (depth < 0.22) continue;

        const worldZ = rz * radius;
        const scale = fov / Math.max(fov * 0.25, fov - worldZ);
        const px = cx + rx * radius * scale;
        const py = cy + ry * radius * scale;
        const twinkle = 0.65 + 0.35 * Math.sin(simTime * d.speed + d.phase);
        const alpha = d.alpha * (0.2 + depth * 0.8) * twinkle;

        ctx.fillStyle = `rgba(245, 214, 142, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, d.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Sort nodes back-to-front and draw glowing 3D metallic beads
      sortedOrder.sort((a, b) => a.rz - b.rz);

      for (let i = 0; i < sortedOrder.length; i++) {
        const n = sortedOrder[i];
        const baseR = (1.6 + n.depth * 2.55) * n.sizeWeight * n.scale;

        if (n.depth > 0.35) {
          const haloRadius = baseR * (3.1 + n.rim * 1.4);
          const haloAlpha = Math.min(
            0.55,
            (0.14 + (n.depth - 0.35) * 0.42 + n.rim * 0.22) * 0.9
          );
          const halo = ctx.createRadialGradient(
            n.px,
            n.py,
            baseR * 0.25,
            n.px,
            n.py,
            haloRadius
          );
          halo.addColorStop(0, `rgba(242, 204, 122, ${haloAlpha.toFixed(3)})`);
          halo.addColorStop(
            0.5,
            `rgba(219, 180, 101, ${(haloAlpha * 0.35).toFixed(3)})`
          );
          halo.addColorStop(1, "rgba(219, 180, 101, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.px, n.py, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          const bead = ctx.createRadialGradient(
            n.px - baseR * 0.32,
            n.py - baseR * 0.32,
            baseR * 0.1,
            n.px,
            n.py,
            baseR
          );
          const beadAlpha = Math.min(1, 0.55 + n.depth * 0.45);
          bead.addColorStop(0, `rgba(255, 248, 225, ${beadAlpha.toFixed(3)})`);
          bead.addColorStop(
            0.48,
            `rgba(230, 190, 108, ${beadAlpha.toFixed(3)})`
          );
          bead.addColorStop(
            1,
            `rgba(153, 110, 36, ${(beadAlpha * 0.92).toFixed(3)})`
          );
          ctx.fillStyle = bead;
          ctx.beginPath();
          ctx.arc(n.px, n.py, baseR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const backAlpha = 0.16 + n.depth * 0.62;
          ctx.fillStyle = `rgba(212, 173, 95, ${backAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.px, n.py, Math.max(0.9, baseR * 0.8), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId && isVisible) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (prefersReducedMotion || window.innerWidth < 768) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      targetTiltX = nx * 0.12;
      targetTiltY = -ny * 0.1;
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    resize();
    drawFrame(0);
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion || !isVisible) {
        drawFrame(0);
      }
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="neural-sphere-canvas"
      aria-hidden="true"
    />
  );
}
