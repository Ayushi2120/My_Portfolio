import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], .interactive-card')
      );
      setHovering(isInteractive);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 transition-opacity duration-200"
      >
        <div
          className={`h-10 w-10 rounded-full border transition-all duration-200 ${
            hovering
              ? 'scale-150 border-[#D97736]/80 bg-[#D97736]/10 shadow-[0_0_18px_rgba(217,119,54,0.25)]'
              : 'scale-100 border-[#B96D42]/45 bg-transparent'
          } ${pressed ? 'scale-90' : ''}`}
        />
      </div>
      <div ref={dotRef} className="fixed left-0 top-0 -ml-1 -mt-1">
        <div
          className={`h-2 w-2 rounded-full bg-[#D97736] shadow-[0_0_10px_rgba(217,119,54,0.75)] transition-transform duration-150 ${
            hovering ? 'scale-125 bg-[#F4F1EB]' : 'scale-100'
          }`}
        />
      </div>
    </div>
  );
}
