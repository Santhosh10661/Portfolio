import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { EditorialProjectVisual } from '@/components/ui/EditorialProjectVisual';
import { Magnetic } from '@/components/core/Magnetic';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function FeaturedProjects() {
  const sectionRef = useRef(null);
  const trackWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const wrapper = trackWrapperRef.current;
    if (!section || !track || !wrapper) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - wrapper.offsetWidth);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - wrapper.offsetWidth, 800)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length)
            );
            setActiveIdx(nextIdx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      const panels = section.querySelectorAll('.project-panel');
      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work-section"
      ref={sectionRef}
      aria-label="Selected Work"
      className="editorial-grid-light relative overflow-x-clip bg-ivory text-ink"
    >
      {/* Intro Header Spread */}
      <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-24 sm:px-10 sm:pt-32 lg:px-14 lg:pb-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone sm:text-[11px]">
          <span className="text-vermilion">03 / SELECTED WORK</span>
          <span>PRODUCTION PLATFORMS &amp; SYSTEMS ({String(projects.length).padStart(2, '0')})</span>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[15vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[11vw] lg:text-[7.5vw]">
              SELECTED <span className="text-vermilion">WORK</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-stone lg:text-right sm:text-[15px]">
              Multi-role logistics suites, academic ERPs, Next.js storefronts,
              and accessible component architecture shipped to real users.
            </p>
            <Magnetic strength={0.22}>
              <Link
                href="/projects"
                data-cursor="INDEX"
                className="group inline-flex items-center gap-3 border border-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-ink hover:text-ivory"
              >
                <span>View Full Index</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Gallery Wrapper (Desktop) / Vertical Stack (Mobile) */}
      <div
        ref={trackWrapperRef}
        className="relative w-full overflow-hidden lg:h-[100svh] lg:border-t lg:border-ink/15"
      >
        {/* Horizontal Counter Bar (Desktop only — clears 67px fixed header) */}
        <div className="pointer-events-none absolute left-0 right-0 top-[68px] z-20 hidden items-center justify-between border-b border-ink/10 bg-ivory/90 px-14 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-stone backdrop-blur-sm lg:flex">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-ink tabular-nums">
              {String(activeIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <span className="text-ink/30">—</span>
            <span className="text-ink">{projects[activeIdx]?.title}</span>
          </div>
          <span>SCROLL TO ADVANCE →</span>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col divide-y divide-ink/15 lg:h-full lg:w-max lg:flex-row lg:divide-x lg:divide-y-0"
          style={{ willChange: 'transform' }}
        >
          {projects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isAlt = idx % 2 === 1;

            return (
              <article
                key={project.slug}
                className="project-panel relative flex w-full shrink-0 items-center px-6 py-16 sm:px-10 sm:py-20 lg:h-full lg:w-[92vw] lg:max-w-[1440px] lg:px-14 lg:pb-12 lg:pt-32"
              >
                <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Text Column */}
                  <div
                    className={`flex flex-col justify-between gap-6 lg:col-span-5 ${
                      isAlt ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-6xl leading-none text-vermilion sm:text-7xl lg:text-8xl">
                          {num}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                          {project.timeline}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                        <span className="border border-ink/25 px-2.5 py-1 text-ink">
                          {project.tier}
                        </span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-5 font-grotesk text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
                        <Link
                          href={`/projects/${project.slug}`}
                          data-cursor="OPEN"
                          className="transition-colors hover:text-vermilion"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-stone">
                        {project.role} · {project.client || 'Independent'}
                      </p>

                      <p className="mt-5 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tech List (Editorial inline, no rounded pills) */}
                    <div className="border-t border-ink/15 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                      {project.tags.join('  /  ')}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Magnetic strength={0.2}>
                        <Link
                          href={`/projects/${project.slug}`}
                          data-cursor="CASE"
                          className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-vermilion"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </Magnetic>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="CODE"
                          className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-vermilion"
                        >
                          <Github className="h-4 w-4" />
                          <span>Source</span>
                        </a>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                          {project.deploymentStatus}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interactive Architectural Preview Plate */}
                  <div
                    className={`lg:col-span-7 ${
                      isAlt ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <EditorialProjectVisual slug={project.slug} dark={isAlt} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Horizontal Scroll Progress Rail (Desktop only) */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-[3px] bg-ink/10 lg:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-vermilion"
            style={{ willChange: 'transform' }}
          />
        </div>
      </div>
    </section>
  );
}
