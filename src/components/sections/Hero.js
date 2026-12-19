import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { personalInfo } from '@/data/personal';
import { useLenis } from '@/components/core/SmoothScrollProvider';
import { Magnetic } from '@/components/core/Magnetic';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const nameLetters = ['S', 'A', 'N', 'T', 'H', 'O', 'S', 'H'];

export function Hero({ introDone = true }) {
  const sectionRef = useRef(null);
  const dialRef = useRef(null);
  const ghostRef = useRef(null);
  const headlineRef = useRef(null);
  const rightColRef = useRef(null);
  const bottomStripRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const lenis = useLenis();

  // Cycle roles cleanly
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  // Mouse-reactive kinetic dial
  useEffect(() => {
    const dial = dialRef.current;
    const section = sectionRef.current;
    if (!dial || !section) return;

    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const xTo = gsap.quickTo(dial, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(dial, 'y', { duration: 0.7, ease: 'power3.out' });
    const rotTo = gsap.quickTo(dial, 'rotation', { duration: 1.1, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 26);
      yTo(ny * 20);
      rotTo(nx * 18);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    return () => section.removeEventListener('mousemove', onMove);
  }, []);

  // Entrance & scroll-scrubbed parallax timeline
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (introDone) {
        const isMobile = window.innerWidth < 768;
        const chars = section.querySelectorAll('.hero-char');
        const reveals = section.querySelectorAll('.hero-reveal');

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.fromTo(
          chars,
          { yPercent: isMobile ? 60 : 112, rotateZ: isMobile ? 0 : 3 },
          {
            yPercent: 0,
            rotateZ: 0,
            duration: isMobile ? 0.55 : 0.9,
            stagger: isMobile ? 0.02 : 0.032,
          }
        )
          .fromTo(
            '.hero-k-block',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: isMobile ? 0.45 : 0.7,
              ease: 'expo.out',
            },
            isMobile ? '-=0.45' : '-=0.65'
          )
          .fromTo(
            reveals,
            { opacity: 0, y: isMobile ? 16 : 24 },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.45 : 0.65,
              stagger: isMobile ? 0.04 : 0.07,
            },
            isMobile ? '-=0.4' : '-=0.55'
          )
          .fromTo(
            dialRef.current,
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.85, ease: 'expo.out' },
            '-=0.65'
          );
      }

      // Scroll-scrubbed parallax exit into next section
      gsap.to(ghostRef.current, {
        yPercent: -35,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to(headlineRef.current, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to(rightColRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [introDone]);

  const handleScrollDown = () => {
    const next = document.getElementById('about-section');
    if (!next) return;
    if (lenis) {
      lenis.scrollTo(next, { duration: 1.1 });
    } else {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="editorial-grid-light relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-ivory pt-20 text-ink sm:pt-24"
    >
      {/* Oversized Ghost Poster Numeral */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="text-stroke-ink pointer-events-none absolute -right-8 top-10 select-none font-display text-[48vw] leading-[0.8] opacity-60 sm:text-[38vw] lg:-right-12 lg:top-6 lg:text-[29vw]"
        style={{ willChange: 'transform' }}
      >
        01
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-6 pb-8 pt-6 sm:px-10 lg:px-14 lg:pt-10">
        {/* Top Metadata Hairline Row */}
        <div className="hero-reveal flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone sm:text-[11px]">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-vermilion" />
            <span className="text-ink">PORTFOLIO INDEX — 2026</span>
          </div>
          <div className="flex items-center gap-4">
            <span>JUNIOR SOFTWARE DEVELOPER @ KRIHA IT SOLUTIONS</span>
            <span className="hidden text-ink/30 sm:inline">/</span>
            <span className="hidden sm:inline">1.5+ YRS EXP</span>
          </div>
        </div>

        {/* Center Poster Grid */}
        <div className="my-auto grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-6">
          {/* Left: Oversized Display Name */}
          <div ref={headlineRef} className="lg:col-span-8" style={{ willChange: 'transform' }}>
            <div className="hero-reveal mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
              <span>[</span>
              <span className="min-w-[230px] text-ink">
                {personalInfo.roles[roleIdx]}
              </span>
              <span>]</span>
            </div>

            <h1 className="relative flex flex-col">
              <span className="flex overflow-hidden py-1 font-display text-[21.5vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[18vw] lg:text-[13.2vw] xl:text-[12.2vw]">
                {nameLetters.map((letter, i) => (
                  <span
                    key={`${letter}-${i}`}
                    className="hero-char inline-block"
                    style={{ willChange: 'transform' }}
                  >
                    {letter}
                  </span>
                ))}
              </span>

              <span className="mt-2 flex items-end gap-4 sm:mt-3 sm:gap-6">
                <span
                  className="hero-k-block inline-flex items-baseline bg-vermilion px-4 pb-1 pt-2 font-display text-[17vw] uppercase leading-[0.8] text-ivory sm:px-6 sm:text-[13vw] lg:text-[9.5vw]"
                  style={{ clipPath: 'inset(0% 0% 0% 0%)', willChange: 'clip-path' }}
                >
                  K.
                </span>
                <span className="hero-reveal pb-1 font-grotesk text-base font-medium leading-tight tracking-tight text-ink sm:text-2xl lg:max-w-md lg:text-[1.75rem]">
                  Engineering high-craft{' '}
                  <span className="underline decoration-vermilion decoration-2 underline-offset-4">
                    web &amp; mobile
                  </span>{' '}
                  products that ship fast and feel deliberate.
                </span>
              </span>
            </h1>
          </div>

          {/* Right: Asymmetric Intro Column + Interactive Kinetic Dial */}
          <div
            ref={rightColRef}
            className="flex flex-col justify-between gap-8 lg:col-span-4 lg:border-l lg:border-ink/15 lg:pl-8"
            style={{ willChange: 'transform' }}
          >
            {/* Interactive Kinetic Rotating Seal */}
            <div
              ref={dialRef}
              data-cursor="SCROLL"
              onClick={handleScrollDown}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleScrollDown()}
              aria-label="Scroll to explore portfolio"
              className="relative hidden h-40 w-40 cursor-pointer items-center justify-center self-end lg:flex xl:h-44 xl:w-44"
              style={{ willChange: 'transform' }}
            >
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full animate-spin-slow text-ink"
              >
                <defs>
                  <path
                    id="heroDialPath"
                    d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="12.5"
                  fontWeight="600"
                  letterSpacing="3.4"
                  className="font-mono uppercase"
                >
                  <textPath href="#heroDialPath">
                    REACT • NEXT.JS • REACT NATIVE • UI CRAFT •
                  </textPath>
                </text>
              </svg>
              <div className="absolute flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 bg-ivory text-vermilion transition-transform duration-300 hover:scale-110">
                <ArrowDownRight className="h-6 w-6" />
              </div>
            </div>

            <div className="hero-reveal space-y-5">
              <p className="max-w-sm text-sm leading-relaxed text-stone sm:text-[15px]">
                Building multi-role production platforms across{' '}
                <span className="font-medium text-ink">
                  logistics, ERP, and e-commerce
                </span>{' '}
                using React.js, Next.js, React Native, and Redux Toolkit.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Magnetic strength={0.25}>
                  <Link
                    href="/projects"
                    data-cursor="WORK"
                    className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-vermilion"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.22}>
                  <Link
                    href="/contact"
                    data-cursor="TALK"
                    className="inline-flex items-center gap-2 border border-ink/30 px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
                  >
                    <span>Get In Touch</span>
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Anchor Strip */}
        <div
          ref={bottomStripRef}
          className="hero-reveal flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone sm:text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="text-ink">REACT.JS</span>
            <span>/</span>
            <span className="text-ink">NEXT.JS</span>
            <span>/</span>
            <span className="text-ink">REACT NATIVE (EXPO &amp; CLI)</span>
            <span className="hidden md:inline">/</span>
            <span className="hidden text-ink md:inline">REDUX TOOLKIT</span>
          </div>

          <button
            type="button"
            onClick={handleScrollDown}
            data-cursor="SCROLL"
            className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-vermilion"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
