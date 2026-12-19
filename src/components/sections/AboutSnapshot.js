import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowDownToLine } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { Magnetic } from '@/components/core/Magnetic';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const manifestoWords = [
  { text: 'I', accent: false },
  { text: 'turn', accent: false },
  { text: 'complex', accent: false },
  { text: 'multi-role', accent: true },
  { text: 'product', accent: false },
  { text: 'workflows', accent: false },
  { text: 'into', accent: false },
  { text: 'sharp,', accent: false },
  { text: 'reliable', accent: true },
  { text: 'web', accent: false },
  { text: '&', accent: false },
  { text: 'mobile', accent: true },
  { text: 'interfaces', accent: false },
  { text: '—', accent: false },
  { text: 'engineered', accent: false },
  { text: 'to', accent: false },
  { text: 'perform', accent: false },
  { text: 'in', accent: false },
  { text: 'production.', accent: true },
];

export function AboutSnapshot() {
  const sectionRef = useRef(null);
  const manifestoRef = useRef(null);
  const visualRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word-by-word ink illumination
      const words = manifestoRef.current?.querySelectorAll('.manifesto-word');
      if (words?.length) {
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      }

      // Clip-path visual plate reveal
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: visualRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Staggered architectural stats reveal
      const statItems = statsRef.current?.querySelectorAll('.stat-cell');
      if (statItems?.length) {
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-section"
      ref={sectionRef}
      aria-label="About"
      className="editorial-grid-dark relative overflow-x-clip bg-ink py-24 text-ivory sm:py-32 lg:py-40"
    >
      {/* Top Section Index Strip */}
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light sm:mb-16 sm:text-[11px]">
          <span className="text-vermilion">02 / PROFILE &amp; APPROACH</span>
          <span>BASED IN CHENNAI, TAMIL NADU — INDIA</span>
        </div>

        {/* Scroll-Scrubbed Editorial Manifesto */}
        <div ref={manifestoRef} className="mb-20 max-w-6xl lg:mb-28">
          <p className="font-grotesk text-3xl font-semibold leading-[1.12] tracking-[-0.025em] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {manifestoWords.map((w, i) => (
              <span
                key={`${w.text}-${i}`}
                className={`manifesto-word mr-[0.28em] inline-block ${
                  w.accent ? 'text-vermilion' : 'text-ivory'
                }`}
              >
                {w.text}
              </span>
            ))}
          </p>
        </div>

        {/* Asymmetric Editorial Magazine Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Architectural Identity Plate (Clip-Path Reveal) */}
          <div className="lg:col-span-5">
            <div
              ref={visualRef}
              className="relative overflow-hidden border border-ivory/15 bg-ink-soft p-7 sm:p-10"
              style={{ clipPath: 'inset(0% 0% 0% 0%)', willChange: 'clip-path, transform' }}
            >
              <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-stone-light">
                <span>IDENTITY / PLATE</span>
                <span className="text-volt">● ACTIVE</span>
              </div>

              <div className="my-10 flex items-center justify-center sm:my-14">
                <div className="relative flex h-48 w-48 items-center justify-center border border-ivory/20 sm:h-56 sm:w-56">
                  <div className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-vermilion" />
                  <div className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-vermilion" />
                  <span className="font-display text-8xl leading-none text-ivory sm:text-9xl">
                    S<span className="text-vermilion">K</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-ivory/15 pt-5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <div className="flex justify-between gap-4">
                  <span className="text-stone-light">ROLE</span>
                  <span className="text-right text-ivory">Junior Software Developer</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-light">COMPANY</span>
                  <span className="text-right text-ivory">Kriha IT Solutions</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-light">DEGREE</span>
                  <span className="text-right text-ivory">MCA · 2023 (70%)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-light">BASE</span>
                  <span className="text-right text-ivory">Chennai, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Biography + Actions */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7 lg:pl-4">
            <div className="space-y-6 text-base leading-[1.7] text-ivory/80 sm:text-lg">
              <p>
                {personalInfo.bio}
              </p>
              <p className="text-stone-light">
                At <span className="font-medium text-ivory">Kriha IT Solutions</span>,
                I progressed from Frontend Intern to Software Developer Trainee
                and now Junior Software Developer — shipping across logistics
                freight systems, academic ERP suites, and commercial Next.js
                storefronts alongside backend and QA teams.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic strength={0.22}>
                <Link
                  href="/about"
                  data-cursor="READ"
                  className="group inline-flex items-center gap-3 bg-ivory px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-vermilion hover:text-ivory"
                >
                  <span>Full Story &amp; Education</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.22}>
                <a
                  href={personalInfo.resumeUrl}
                  download="Santhosh_K_Resume.pdf"
                  data-cursor="CV"
                  className="inline-flex items-center gap-2.5 border border-ivory/25 px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-vermilion hover:text-vermilion"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Hairline Architectural Statistics Strip (Real Data Only) */}
        <div
          ref={statsRef}
          className="mt-20 grid grid-cols-2 border-y border-ivory/15 lg:mt-28 lg:grid-cols-4"
        >
          {personalInfo.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`stat-cell px-4 py-8 sm:px-6 sm:py-10 ${
                idx % 2 === 1 ? 'border-l border-ivory/15' : ''
              } ${idx >= 2 ? 'border-t border-ivory/15 lg:border-t-0' : ''} ${
                idx === 2 ? 'lg:border-l lg:border-ivory/15' : ''
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-light">
                0{idx + 1} / {stat.label}
              </span>
              <p className="mt-3 font-display text-4xl uppercase leading-none text-ivory sm:text-5xl xl:text-6xl">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
