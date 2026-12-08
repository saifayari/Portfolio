import React, { useEffect, useRef } from 'react';

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  accent: boolean;
  phase: number;
}

interface FlowWave {
  yRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  accent: boolean;
  packetT: number;
  packetSpeed: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * High-impact full-page futuristic animated background:
 * - Reactive constellation mesh with cursor connections
 * - 5 dynamic flowing data waves with glowing comet-tail packets
 * - Pulsing architectural grid intersections
 * - Click sonar ripples & scroll parallax
 */
export const GlobalBackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    const nodes: MeshNode[] = [];
    const ripples: Ripple[] = [];
    const NODE_COUNT = 82;

    const waves: FlowWave[] = [
      {
        yRatio: 0.16,
        amplitude: 42,
        frequency: 0.0026,
        speed: 0.0018,
        phase: 0.2,
        accent: true,
        packetT: 0.1,
        packetSpeed: 0.0042,
      },
      {
        yRatio: 0.34,
        amplitude: 56,
        frequency: 0.0019,
        speed: -0.0014,
        phase: 1.4,
        accent: false,
        packetT: 0.45,
        packetSpeed: 0.0034,
      },
      {
        yRatio: 0.54,
        amplitude: 48,
        frequency: 0.0023,
        speed: 0.0016,
        phase: 2.8,
        accent: true,
        packetT: 0.72,
        packetSpeed: 0.0048,
      },
      {
        yRatio: 0.73,
        amplitude: 60,
        frequency: 0.0017,
        speed: -0.0015,
        phase: 4.1,
        accent: false,
        packetT: 0.25,
        packetSpeed: 0.0031,
      },
      {
        yRatio: 0.89,
        amplitude: 36,
        frequency: 0.0028,
        speed: 0.002,
        phase: 5.2,
        accent: true,
        packetT: 0.6,
        packetSpeed: 0.0045,
      },
    ];

    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.68,
          vy: (Math.random() - 0.5) * 0.68,
          size: Math.random() > 0.72 ? 2.4 : 1.45,
          depth: 0.4 + Math.random() * 0.8,
          accent: Math.random() > 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        alpha: 0.55,
      });
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick);

    const getWaveY = (wave: FlowWave, x: number, baseY: number, phaseShift: number) =>
      baseY +
      Math.sin(x * wave.frequency + phaseShift) * wave.amplitude +
      Math.cos(x * wave.frequency * 0.55 - phaseShift * 0.8) * (wave.amplitude * 0.4);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      smoothScrollY += (scrollY - smoothScrollY) * 0.1;

      // 1. Dynamic breathing aurora orbs
      const orb1X = width * (0.18 + 0.14 * Math.sin(time * 0.00045));
      const orb1Y = height * (0.25 + 0.1 * Math.cos(time * 0.0005));
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, width * 0.44);
      grad1.addColorStop(0, 'rgba(168, 230, 160, 0.12)');
      grad1.addColorStop(0.45, 'rgba(22, 52, 54, 0.16)');
      grad1.addColorStop(1, 'rgba(8, 11, 16, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.82 + 0.12 * Math.cos(time * 0.00038));
      const orb2Y = height * (0.72 + 0.12 * Math.sin(time * 0.00042));
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, width * 0.46);
      grad2.addColorStop(0, 'rgba(168, 230, 160, 0.1)');
      grad2.addColorStop(0.5, 'rgba(17, 34, 46, 0.2)');
      grad2.addColorStop(1, 'rgba(8, 11, 16, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle pulsing architectural grid intersections
      const gridSize = 96;
      const offsetY = -(smoothScrollY * 0.25) % gridSize;
      for (let gx = 0; gx < width; gx += gridSize) {
        for (let gy = offsetY; gy < height; gy += gridSize) {
          const pulse = Math.sin(gx * 0.015 + gy * 0.015 + time * 0.0022);
          if (pulse > 0.72) {
            const intensity = (pulse - 0.72) / 0.28;
            ctx.beginPath();
            ctx.arc(gx, gy, 1.5 + intensity * 1.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(168, 230, 160, ${intensity * 0.35})`;
            ctx.fill();
          }
        }
      }

      // 3. Flowing sinusoidal data-stream waves + glowing comet-tail packets
      const scrollParallax = (smoothScrollY * 0.12) % height;
      for (const wave of waves) {
        const baseY =
          ((wave.yRatio * height - scrollParallax * 0.45 + height * 2) % (height + 140)) -
          70;
        const phaseShift = prefersReduced ? wave.phase : time * wave.speed + wave.phase;

        ctx.beginPath();
        const step = 22;
        for (let x = 0; x <= width + step; x += step) {
          const y = getWaveY(wave, x, baseY, phaseShift);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.accent
          ? 'rgba(168, 230, 160, 0.2)'
          : 'rgba(146, 155, 166, 0.12)';
        ctx.lineWidth = wave.accent ? 1.4 : 1;
        ctx.stroke();

        // Comet-tail packet gliding along the wave
        if (!prefersReduced) {
          wave.packetT = (wave.packetT + wave.packetSpeed) % 1;
          const headX = wave.packetT * width;
          const tailLen = 90;

          ctx.beginPath();
          for (let s = 0; s <= 12; s++) {
            const tx = headX - (tailLen * (12 - s)) / 12;
            const ty = getWaveY(wave, tx, baseY, phaseShift);
            if (s === 0) ctx.moveTo(tx, ty);
            else ctx.lineTo(tx, ty);
          }
          const cometGrad = ctx.createLinearGradient(headX - tailLen, baseY, headX, baseY);
          cometGrad.addColorStop(0, 'rgba(168, 230, 160, 0)');
          cometGrad.addColorStop(
            1,
            wave.accent ? 'rgba(168, 230, 160, 0.9)' : 'rgba(244, 245, 242, 0.65)'
          );
          ctx.strokeStyle = cometGrad;
          ctx.lineWidth = wave.accent ? 2.6 : 1.8;
          ctx.stroke();

          const headY = getWaveY(wave, headX, baseY, phaseShift);
          ctx.beginPath();
          ctx.arc(headX, headY, wave.accent ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = wave.accent ? '#A8E6A0' : '#F4F5F2';
          ctx.shadowColor = '#A8E6A0';
          ctx.shadowBlur = 14;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // 4. Reactive constellation mesh with cursor links
      const screenNodes = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }

        const py =
          ((n.y - smoothScrollY * 0.16 * n.depth) % (height + 40) + (height + 40)) %
            (height + 40) -
          20;

        let cursorProximity = 0;
        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = py - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 210) cursorProximity = 1 - d / 210;
        }

        return { x: n.x, y: py, node: n, cursorProximity };
      });

      const linkDist = 145;
      for (let i = 0; i < screenNodes.length; i++) {
        const a = screenNodes[i];

        if (a.cursorProximity > 0.1) {
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(a.x, a.y);
          ctx.strokeStyle = `rgba(168, 230, 160, ${a.cursorProximity * 0.35})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        for (let j = i + 1; j < screenNodes.length; j++) {
          const b = screenNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < linkDist) {
            const boost = Math.max(a.cursorProximity, b.cursorProximity);
            const alpha = (1 - dist / linkDist) * 0.22 + boost * 0.25;
            const highlight = (a.node.accent && b.node.accent) || boost > 0.2;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = highlight
              ? `rgba(168, 230, 160, ${alpha})`
              : `rgba(146, 155, 166, ${alpha * 0.7})`;
            ctx.lineWidth = highlight ? 0.95 : 0.65;
            ctx.stroke();
          }
        }
      }

      for (const item of screenNodes) {
        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.003 + item.node.phase);
        const r = item.node.size + item.cursorProximity * 1.8;

        ctx.beginPath();
        ctx.arc(item.x, item.y, r, 0, Math.PI * 2);
        if (item.node.accent || item.cursorProximity > 0.25) {
          ctx.fillStyle = `rgba(168, 230, 160, ${Math.min(1, 0.72 * twinkle + item.cursorProximity * 0.4)})`;
          ctx.shadowColor = '#A8E6A0';
          ctx.shadowBlur = 10 + item.cursorProximity * 8;
        } else {
          ctx.fillStyle = `rgba(244, 245, 242, ${0.42 * twinkle})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 5. Click sonar ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 5.5;
        rip.alpha *= 0.945;
        if (rip.alpha < 0.015) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 230, 160, ${rip.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
