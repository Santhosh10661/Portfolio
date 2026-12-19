import { useEffect, useRef, useState } from 'react';

export function ScrollProgress() {
  const barRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
      setPct(Math.round(ratio * 100));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2px] bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-vermilion"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Subtle right-edge readout on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 right-5 z-[60] hidden items-center gap-2 border border-ink/15 bg-ivory/90 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur-sm lg:flex"
      >
        <span className="h-1.5 w-1.5 bg-vermilion" />
        <span className="tabular-nums">{String(pct).padStart(2, '0')}%</span>
      </div>
    </>
  );
}
