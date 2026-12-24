import React, { useEffect, useState } from 'react';

export default function Background3D() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [enablePointerGlow, setEnablePointerGlow] = useState(false);

  useEffect(() => {
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isTouch || reducedMotion) {
      setEnablePointerGlow(false);
      return;
    }

    setEnablePointerGlow(true);
    let rafId = null;

    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep Navy Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07111F] via-[#091627] to-[#07111F]" />

      {/* Fine Technology Grid */}
      <div className="tech-grid-bg absolute inset-0 opacity-75" />

      {/* Ambient Cyan Radial Glows */}
      <div className="animate-pulse-glow absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#22D3EE]/[0.07] blur-[110px]" />
      <div className="animate-pulse-glow absolute right-[-120px] top-[35%] h-[460px] w-[460px] rounded-full bg-[#38BDF8]/[0.06] blur-[125px]" />
      <div className="absolute bottom-[-160px] left-[25%] h-[380px] w-[380px] rounded-full bg-[#22D3EE]/[0.05] blur-[120px]" />

      {/* Floating Subtle Geometric Elements (hidden on small screens for perf) */}
      <div className="animate-float-slow hidden md:block absolute left-[8%] top-[24%] h-2.5 w-2.5 rotate-45 border border-[#22D3EE]/30" />
      <div className="animate-float-slow hidden md:block absolute right-[12%] top-[62%] h-3 w-3 rounded-full border border-[#38BDF8]/25" />
      <div className="animate-float-slow hidden lg:block absolute left-[18%] bottom-[18%] h-2 w-2 rounded-full bg-[#22D3EE]/30" />

      {/* Mouse-Following Soft Glow (Desktop non-touch only) */}
      {enablePointerGlow && (
        <div
          className="fixed h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            background:
              'radial-gradient(circle, rgba(34, 211, 238, 0.075) 0%, rgba(56, 189, 248, 0.02) 40%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
}
