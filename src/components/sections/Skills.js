import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillCategories } from '@/data/skills';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Map existing SVG assets in public/svg/ to real skills
const skillSvgMap = {
  'JavaScript (ES6+)': '/svg/javascript-1.svg',
  'HTML5 & Semantic Web': '/svg/html-icon.svg',
  'CSS3 & Modern Layouts': '/svg/css-icon.svg',
  'React.js': '/svg/react-js-icon.svg',
  'React Native (Expo & CLI/Bare)': '/svg/react-js-icon.svg',
  'Tailwind CSS': '/svg/tailwind.svg',
  'SCSS / SASS': '/svg/scss.svg',
};

const marqueePrimary = [
  'REACT.JS',
  'NEXT.JS',
  'REACT NATIVE',
  'REDUX TOOLKIT',
  'JAVASCRIPT ES6+',
  'TAILWIND CSS',
  'MATERIAL UI',
  'REST API',
];

const marqueeSecondary = [
  'CROSS-PLATFORM UI',
  'SCSS / SASS',
  'AXIOS',
  'CONTEXT API',
  'HTML5 & CSS3',
  'FRAMER MOTION',
  'COMPONENT ARCHITECTURE',
  'PERFORMANCE',
];

export function Skills() {
  const sectionRef = useRef(null);
  const floatRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((s) => ({
      ...s,
      category: cat.name,
      svg: skillSvgMap[s.name] || null,
    }))
  );

  const visibleSkills =
    activeCategory === 'All'
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  const categories = ['All', ...skillCategories.map((c) => c.name)];

  // Cursor-following floating preview plate (desktop fine pointer only)
  useEffect(() => {
    const floatEl = floatRef.current;
    const section = sectionRef.current;
    if (!floatEl || !section) return;

    const isFine = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
    if (!isFine) return;

    const xTo = gsap.quickTo(floatEl, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(floatEl, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      const targetX = Math.min(e.clientX + 44, window.innerWidth - 260);
      const targetY = Math.max(88, e.clientY - 110);
      xTo(targetX);
      yTo(targetY);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    return () => section.removeEventListener('mousemove', onMove);
  }, []);

  // Scroll-reveal for heading and marquee velocity feel
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-row',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.skill-list',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="skills-section"
      ref={sectionRef}
      aria-label="Skills and Technologies"
      className="editorial-grid-dark relative overflow-x-clip bg-ink py-24 text-ivory sm:py-32 lg:py-36"
    >
      {/* Floating Cursor-Following Preview Plate (Desktop) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[80] hidden w-56 border border-vermilion bg-ink p-4 shadow-none transition-opacity duration-200 lg:block ${
          hoveredSkill ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform, opacity' }}
      >
        {hoveredSkill && (
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-vermilion">
              <span>{hoveredSkill.level}</span>
              <span>{hoveredSkill.highlight ? 'CORE' : 'PROFICIENT'}</span>
            </div>
            <div className="flex items-center gap-3">
              {hoveredSkill.svg ? (
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/15 bg-ivory p-1.5">
                  <Image
                    src={hoveredSkill.svg}
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-contain"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/15 bg-vermilion font-display text-xl text-ivory">
                  {hoveredSkill.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-grotesk text-sm font-bold leading-tight text-ivory">
                  {hoveredSkill.name}
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-stone-light">
                  {hoveredSkill.category}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Opposing Kinetic Typography Marquees */}
      <div className="mb-20 select-none overflow-hidden border-y border-ivory/15 py-5 sm:mb-24 sm:py-6">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...marqueePrimary, ...marqueePrimary].map((word, idx) => (
            <span
              key={`m1-${idx}`}
              className="flex items-center gap-10 font-display text-4xl uppercase leading-none text-ivory sm:text-6xl lg:text-7xl"
            >
              <span>{word}</span>
              <span className="inline-block h-3 w-3 rounded-full bg-vermilion" />
            </span>
          ))}
        </div>

        <div className="mt-4 flex w-max animate-marquee-reverse items-center gap-10 whitespace-nowrap">
          {[...marqueeSecondary, ...marqueeSecondary].map((word, idx) => (
            <span
              key={`m2-${idx}`}
              className="text-stroke-ivory flex items-center gap-10 font-display text-4xl uppercase leading-none sm:text-6xl lg:text-7xl"
            >
              <span>{word}</span>
              <span className="inline-block h-2.5 w-2.5 bg-volt" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light sm:text-[11px]">
          <span className="text-vermilion">04 / TECHNICAL STACK &amp; CRAFT</span>
          <span>{allSkills.length} TECHNOLOGIES &amp; PRACTICES</span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-5xl uppercase leading-[0.88] text-ivory sm:text-7xl lg:text-8xl">
              TOOLS &amp; <span className="text-vermilion">EXPERTISE</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-stone-light sm:text-[15px]">
              No progress bars or guesswork. Hover over any technology below to
              inspect its role in my daily frontend and cross-platform mobile
              engineering workflow.
            </p>
          </div>
        </div>

        {/* Minimal Editorial Underline Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-ivory/15 pb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative pb-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? 'text-vermilion'
                    : 'text-stone-light hover:text-ivory'
                }`}
              >
                {cat}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-vermilion" />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Full-Width Index Rows */}
        <div className="skill-list divide-y divide-ivory/15 border-b border-ivory/15">
          {visibleSkills.map((skill, idx) => (
            <div
              key={`${skill.category}-${skill.name}`}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="skill-row group relative grid cursor-default grid-cols-12 items-center gap-4 overflow-hidden px-2 py-4 transition-colors duration-300 hover:bg-vermilion hover:text-ivory sm:px-4 sm:py-5"
            >
              <span className="col-span-2 font-mono text-[11px] tracking-[0.16em] text-stone-light transition-colors group-hover:text-ivory sm:col-span-1">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="col-span-7 flex items-center gap-3 sm:col-span-6">
                <span className="font-grotesk text-xl font-bold tracking-tight text-ivory transition-transform duration-300 ease-editorial group-hover:translate-x-2 sm:text-2xl lg:text-3xl">
                  {skill.name}
                </span>
                {skill.highlight && (
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-volt group-hover:bg-ivory sm:inline-block" />
                )}
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-stone-light transition-colors group-hover:text-ivory/90 sm:col-span-3 sm:block">
                {skill.category}
              </span>

              <span className="col-span-3 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion transition-colors group-hover:text-ivory sm:col-span-2">
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
