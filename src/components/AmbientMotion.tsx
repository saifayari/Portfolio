import React, { useEffect, useRef } from 'react';

/**
 * Provides a 60fps top scroll-progress line and a silky-smooth
 * lerped ambient spotlight that subtly follows the pointer on desktop.
 */
export const AmbientMotion: React.FC = () => {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animateAura = () => {
      if (!prefersReduced && auraRef.current) {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        auraRef.current.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      }
      rafId = requestAnimationFrame(animateAura);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateAura);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <>
      {/* Razor-thin top scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
        aria-hidden="true"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#A8E6A0]/60 via-[#A8E6A0] to-[#F4F5F2] shadow-[0_0_10px_rgba(168,230,160,0.6)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Subtle ambient pointer aura (desktop only) */}
      <div
        ref={auraRef}
        className="hidden lg:block fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-0 opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(168,230,160,0.055) 0%, rgba(168,230,160,0.015) 40%, transparent 70%)',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
    </>
  );
};
