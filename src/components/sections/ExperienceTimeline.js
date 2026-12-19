import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { experiences } from '@/data/experience';
import { educations } from '@/data/education';
import { certifications } from '@/data/certifications';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-drawn vertical progress spine
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      // Staggered timeline entries
      const items = section.querySelectorAll('.timeline-entry');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // Certificate clip-path reveal
      const certs = section.querySelectorAll('.cert-frame');
      certs.forEach((cert, i) => {
        gsap.fromTo(
          cert,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            delay: i * 0.07,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: cert,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="experience-section"
      ref={sectionRef}
      aria-label="Experience, Education and Certifications"
      className="editorial-grid-light relative overflow-x-clip bg-ivory py-24 text-ink sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone sm:text-[11px]">
          <span className="text-vermilion">05 / EXPERIENCE &amp; EDUCATION</span>
          <span>2018 — PRESENT</span>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-5xl uppercase leading-[0.88] text-ink sm:text-7xl lg:text-8xl">
              CAREER <span className="text-vermilion">TIMELINE</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-stone sm:text-[15px]">
              Continuous growth at Kriha IT Solutions — from frontend intern to
              shipping multi-panel enterprise web and native mobile systems.
            </p>
          </div>
        </div>

        {/* Scroll-Drawn Vertical Spine Timeline */}
        <div className="timeline-container relative pl-6 sm:pl-10 lg:pl-14">
          {/* Background Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-[1px] bg-ink/15 sm:left-[7px]"
          />
          {/* Scroll-Animated Vermilion Progress Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-[2px] origin-top scale-y-0 bg-vermilion sm:left-[7px]"
            style={{ willChange: 'transform' }}
          />

          {/* Professional Experience */}
          <div className="space-y-16 sm:space-y-20">
            {experiences.map((exp) => (
              <article
                key={`${exp.role}-${exp.period}`}
                className="timeline-entry relative grid grid-cols-1 gap-6 border-b border-ink/15 pb-14 lg:grid-cols-12 lg:gap-10"
              >
                {/* Node Square */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-2 h-3 w-3 bg-ink sm:-left-[37px] lg:-left-[53px]"
                />

                {/* Oversized Year / Period */}
                <div className="lg:col-span-4">
                  <p className="font-display text-4xl uppercase leading-none text-vermilion sm:text-5xl">
                    {exp.period}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                    {exp.type} · {exp.company}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone/80">
                    {exp.location}
                  </p>
                </div>

                {/* Role Content */}
                <div className="lg:col-span-8">
                  <h3 className="font-grotesk text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {exp.role}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                    {exp.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-l-2 border-ink/15 pl-4 text-sm leading-relaxed text-ink/85">
                    {exp.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    {exp.technologies.join('  /  ')}
                  </div>
                </div>
              </article>
            ))}

            {/* Academic Education */}
            {educations.map((edu) => (
              <article
                key={edu.degree}
                className="timeline-entry relative grid grid-cols-1 gap-6 border-b border-ink/15 pb-14 lg:grid-cols-12 lg:gap-10"
              >
                {/* Outlined Node Square */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-2 h-3 w-3 border-2 border-ink bg-ivory sm:-left-[37px] lg:-left-[53px]"
                />

                <div className="lg:col-span-4">
                  <p className="text-stroke-ink font-display text-4xl uppercase leading-none sm:text-5xl">
                    {edu.period}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                    EDUCATION · SCORE {edu.score}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone/80">
                    {edu.location}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-grotesk text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-vermilion">
                    {edu.institution} — {edu.university}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                    {edu.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications Editorial Contact Sheet */}
        <div className="mt-24 lg:mt-32">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone sm:text-[11px]">
            <span>VERIFIED CREDENTIALS — META &amp; GOOGLE</span>
            <span>CLICK TO INSPECT</span>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {certifications.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                data-cursor="ZOOM"
                className="group flex flex-col text-left"
              >
                <div
                  className="cert-frame relative aspect-[4/3] w-full overflow-hidden border border-ink/15 bg-paper"
                  style={{ clipPath: 'inset(0% 0% 0% 0%)', willChange: 'clip-path' }}
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate by ${cert.issuer}`}
                    fill
                    className="object-cover grayscale transition-all duration-500 ease-editorial group-hover:scale-105 group-hover:grayscale-0"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute right-3 top-3 bg-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory">
                    {cert.grade}
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3 border-t border-ink/15 pt-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                      0{idx + 1} / {cert.issuer} · {cert.date}
                    </span>
                    <h4 className="mt-1 font-grotesk text-base font-bold leading-snug text-ink transition-colors group-hover:text-vermilion">
                      {cert.title}
                    </h4>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-stone transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-ink/95 p-6 sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-ivory/20 bg-ink p-4 sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-ivory/15 pb-3 text-ivory">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                    {selectedCert.issuer} · {selectedCert.date} · GRADE {selectedCert.grade}
                  </p>
                  <h3 className="mt-1 font-grotesk text-lg font-bold sm:text-2xl">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="border border-ivory/25 p-2 text-ivory transition-colors hover:bg-vermilion"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-soft">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 92vw, 900px"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
