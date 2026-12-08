import React, { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  isAccent: boolean;
  pulsePhase: number;
}

interface DataPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export const HeroNeuralCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      normX: 0,
      normY: 0,
      px: 0,
      py: 0,
      active: false,
    };

    const NODE_COUNT = 78;
    const nodes: Node3D[] = [];
    const pulses: DataPulse[] = [];
    const ripples: Ripple[] = [];

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 130 + Math.random() * 255;

        nodes.push({
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta) * 0.74,
          z: r * Math.cos(phi),
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          vz: (Math.random() - 0.5) * 0.2,
          radius: Math.random() > 0.76 ? 3.0 : 1.75,
          isAccent: Math.random() > 0.58,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      mouse.px = px;
      mouse.py = py;
      mouse.normX = (px - width / 2) / (width / 2);
      mouse.normY = (py - height / 2) / (height / 2);
      mouse.active = true;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 8,
        alpha: 0.6,
      });
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    initNodes();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let rotY = 0;
    let rotX = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width >= 1024 ? width * 0.67 : width * 0.5;
      const centerY = height * 0.5;

      // Atmospheric radial glow behind neural core
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        24,
        centerX,
        centerY,
        Math.min(width, height) * 0.56
      );
      glow.addColorStop(0, 'rgba(168, 230, 160, 0.11)');
      glow.addColorStop(0.42, 'rgba(17, 24, 32, 0.22)');
      glow.addColorStop(1, 'rgba(8, 11, 16, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle rotating orbital telemetry rings
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.00008);
      ctx.beginPath();
      ctx.ellipse(0, 0, 265, 115, 0.28, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(168, 230, 160, 0.07)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 10]);
      ctx.stroke();

      ctx.rotate(-time * 0.00014);
      ctx.beginPath();
      ctx.ellipse(0, 0, 195, 195, -0.35, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(146, 155, 166, 0.06)';
      ctx.setLineDash([2, 12]);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);

      // Smooth rotation influenced by mouse
      const targetRotY = mouse.active ? mouse.normX * 0.42 : 0;
      const targetRotX = mouse.active ? -mouse.normY * 0.28 : 0;
      const autoSpin = prefersReduced ? 0 : time * 0.00013;
      rotY += (targetRotY + autoSpin - rotY) * 0.035;
      rotX += (targetRotX - rotX) * 0.035;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const focalLength = 540;

      const projected = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;

          const dist = Math.sqrt(n.x * n.x + n.y * n.y + n.z * n.z);
          if (dist > 395 || dist < 90) {
            n.vx *= -1;
            n.vy *= -1;
            n.vz *= -1;
          }
        }

        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const scale = focalLength / (focalLength + z2 + 320);
        const px = centerX + x1 * scale;
        const py = centerY + y2 * scale;

        let mouseBoost = 0;
        if (mouse.active) {
          const mdx = px - mouse.px;
          const mdy = py - mouse.py;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 180) {
            mouseBoost = 1 - mDist / 180;
          }
        }

        return {
          px,
          py,
          scale,
          z: z2,
          mouseBoost,
          node: n,
        };
      });

      // Draw edges and spawn data streams
      const maxDist = 152;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];

        // Synaptic link from cursor to nearby nodes
        if (a.mouseBoost > 0.25) {
          ctx.beginPath();
          ctx.moveTo(mouse.px, mouse.py);
          ctx.lineTo(a.px, a.py);
          ctx.strokeStyle = `rgba(168, 230, 160, ${a.mouseBoost * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < maxDist) {
            const boost = Math.max(a.mouseBoost, b.mouseBoost);
            const alpha =
              (1 - d / maxDist) * 0.26 * Math.min(a.scale, b.scale) +
              boost * 0.16;
            const isHighlighted = (a.node.isAccent && b.node.isAccent) || boost > 0.3;

            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = isHighlighted
              ? `rgba(168, 230, 160, ${Math.min(0.65, alpha * 1.45)})`
              : `rgba(146, 155, 166, ${alpha})`;
            ctx.lineWidth = isHighlighted ? 1.05 : 0.65;
            ctx.stroke();

            if (!prefersReduced && pulses.length < 24 && Math.random() < 0.0016) {
              pulses.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.013 + Math.random() * 0.016,
              });
            }
          }
        }
      }

      // Draw flowing data stream pulses with trailing glow
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulses.splice(p, 1);
          continue;
        }
        const a = projected[pulse.fromIdx];
        const b = projected[pulse.toIdx];
        if (!a || !b) continue;

        const x = a.px + (b.px - a.px) * pulse.progress;
        const y = a.py + (b.py - a.py) * pulse.progress;
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(168, 230, 160, 0.95)';
        ctx.shadowColor = '#A8E6A0';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw click shockwave ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 4.5;
        rip.alpha *= 0.94;
        if (rip.alpha < 0.02) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 230, 160, ${rip.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Draw nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const item of sorted) {
        const { px, py, scale, mouseBoost, node } = item;
        const pulse = 0.75 + 0.25 * Math.sin(time * 0.0022 + node.pulsePhase);
        const r = Math.max(0.95, node.radius * scale * (1.35 + mouseBoost * 0.65));

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);

        if (node.isAccent || mouseBoost > 0.35) {
          ctx.fillStyle = `rgba(168, 230, 160, ${Math.min(1, 0.85 * pulse + mouseBoost * 0.3)})`;
          ctx.shadowColor = 'rgba(168, 230, 160, 0.75)';
          ctx.shadowBlur = 13 * scale + mouseBoost * 8;
        } else {
          ctx.fillStyle = `rgba(244, 245, 242, ${0.46 * scale})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
