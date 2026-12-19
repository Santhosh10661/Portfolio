import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine =
      window.matchMedia('(pointer: fine)').matches &&
      window.innerWidth >= 1024;
    if (!fine) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setActive(true);
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea');
      if (interactive) {
        setLabel('');
        setActive(true);
        return;
      }

      setLabel('');
      setActive(false);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };
    const onEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[200] -translate-x-1/2 -translate-y-1/2 rounded-full bg-vermilion transition-[width,height,opacity] duration-200 ${
          active ? 'h-2 w-2' : 'h-2.5 w-2.5'
        }`}
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[199]"
        style={{ willChange: 'transform' }}
      >
        {label ? (
          <div className="translate-x-4 translate-y-4 whitespace-nowrap border border-vermilion bg-ink px-2.5 py-1 text-ivory">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em]">
              {label}
            </span>
          </div>
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color,transform] duration-200 ease-editorial ${
              active
                ? 'h-11 w-11 border-vermilion bg-vermilion/10'
                : 'h-8 w-8 border-vermilion/60 bg-transparent'
            } ${pressed ? 'scale-90' : 'scale-100'}`}
          />
        )}
      </div>
    </>
  );
}
