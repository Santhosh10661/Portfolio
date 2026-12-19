import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ArrowUpRight, Github } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { projects } from '@/data/projects';
import { EditorialProjectVisual } from '@/components/ui/EditorialProjectVisual';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Magnetic } from '@/components/core/Magnetic';

const categories = [
  'All',
  'Logistics & Supply Chain',
  'EdTech & Enterprise ERP',
  'E-commerce & Retail Tech',
  'Design Systems & Open Source',
];

export default function ProjectsIndexPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const heroRef = useRef(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!heroRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proj-hero-reveal',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power4.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <Layout
      title="Selected Work — Santhosh K | Frontend Developer"
      description="Case studies across logistics platforms, school & college ERPs, Next.js e-commerce, and design systems built by Santhosh K."
    >
      <div ref={heroRef} className="editorial-grid-light bg-ivory pt-32 text-ink sm:pt-40">
        <div className="mx-auto max-w-[1600px] px-6 pb-20 sm:px-10 lg:px-14 lg:pb-28">
          {/* Header */}
          <div className="proj-hero-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            <span className="text-vermilion">WORK / COMPLETE ARCHIVE</span>
            <span>{String(projects.length).padStart(2, '0')} CASE STUDIES</span>
          </div>

          <h1 className="proj-hero-reveal font-display text-[15vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[11vw] lg:text-[8vw]">
            SELECTED <span className="text-vermilion">WORK.</span>
          </h1>

          <p className="proj-hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-stone sm:text-lg">
            Production web platforms, companion React Native apps, and UI
            systems built during my tenure at Kriha IT Solutions and independent
            exploration.
          </p>

          {/* Editorial Filter Tabs */}
          <div className="proj-hero-reveal mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-ink/15 py-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative pb-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'font-semibold text-vermilion'
                      : 'text-stone hover:text-ink'
                  }`}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="workFilterLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-vermilion"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Alternating Full-Width Editorial Spreads */}
          <div className="mt-16 divide-y divide-ink/15">
            <AnimatePresence mode="wait">
              {filtered.map((project, idx) => {
                const isAlt = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                    className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20"
                  >
                    <div
                      className={`flex flex-col gap-6 lg:col-span-5 ${
                        isAlt ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-6xl leading-none text-vermilion sm:text-7xl">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                          {project.timeline}
                        </span>
                      </div>

                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                          {project.tier} · {project.category}
                        </span>
                        <h2 className="mt-2 font-grotesk text-3xl font-bold leading-tight text-ink sm:text-4xl">
                          <Link
                            href={`/projects/${project.slug}`}
                            data-cursor="CASE"
                            className="transition-colors hover:text-vermilion"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                          {project.summary}
                        </p>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 border-y border-ink/15 py-4">
                        {project.metrics.map((m, i) => (
                          <div
                            key={m.label}
                            className={i > 0 ? 'border-l border-ink/15 pl-3' : 'pr-3'}
                          >
                            <span className="block font-display text-xl uppercase leading-none text-ink sm:text-2xl">
                              {m.value}
                            </span>
                            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-stone">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                        {project.tags.join('  /  ')}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <Magnetic strength={0.2}>
                          <Link
                            href={`/projects/${project.slug}`}
                            data-cursor="OPEN"
                            className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-vermilion"
                          >
                            <span>Read Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </Magnetic>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-vermilion"
                          >
                            <Github className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        isAlt ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <EditorialProjectVisual slug={project.slug} dark={isAlt} />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ContactCTA />
    </Layout>
  );
}
