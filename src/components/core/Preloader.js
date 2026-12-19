import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const monogramRef = useRef(null);
  const metaRef = useRef(null);
  const [count, setCount] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const alreadySeen = sessionStorage.getItem('sk_intro_seen') === '1';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (alreadySeen || prefersReduced) {
      setHidden(true);
      onComplete?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('sk_intro_seen', '1');
          document.body.style.overflow = '';
          setHidden(true);
          onComplete?.();
        },
      });

      tl.from(monogramRef.current, {
        yPercent: 105,
        duration: 0.6,
        ease: 'power4.out',
      })
        .from(
          metaRef.current,
          {
            opacity: 0,
            y: 12,
            duration: 0.4,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.05,
            ease: 'power3.inOut',
            onUpdate: () => {
              setCount(Math.round(counter.value));
            },
          },
          '-=0.25'
        )
        .to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 1.05,
            ease: 'power3.inOut',
          },
          '<'
        )
        .to(
          monogramRef.current,
          {
            yPercent: -115,
            duration: 0.55,
            ease: 'power4.in',
          },
          '+=0.08'
        )
        .to(
          metaRef.current,
          {
            opacity: 0,
            y: -12,
            duration: 0.3,
            ease: 'power2.in',
          },
          '<'
        )
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '-=0.18'
        );
    }, containerRef);

    return () => {
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[150] flex flex-col justify-between bg-ink px-6 py-8 text-ivory sm:px-10 sm:py-10"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/60">
        <span>SANTHOSH K — PORTFOLIO</span>
        <span>EDITION 2026</span>
      </div>

      {/* Center Monogram */}
      <div className="relative flex flex-col items-center justify-center">
        <div className="overflow-hidden">
          <div
            ref={monogramRef}
            className="font-display text-[28vw] leading-[0.82] tracking-tight text-ivory sm:text-[22vw] lg:text-[16vw]"
          >
            S<span className="text-vermilion">K</span>
          </div>
        </div>
        <div
          ref={metaRef}
          className="mt-4 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/70"
        >
          <span>FRONTEND ENGINEERING</span>
          <span className="h-1 w-1 rounded-full bg-vermilion" />
          <span>CHENNAI, IN</span>
        </div>
      </div>

      {/* Bottom Progress & Counter */}
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/50">
            INITIALIZING EXPERIENCE
          </span>
          <span className="font-display text-5xl leading-none tabular-nums text-ivory sm:text-7xl">
            {String(count).padStart(3, '0')}
            <span className="text-vermilion">%</span>
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-ivory/15">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-vermilion"
          />
        </div>
      </div>
    </div>
  );
}
