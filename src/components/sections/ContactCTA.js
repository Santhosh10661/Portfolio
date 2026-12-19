import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { Magnetic } from '@/components/core/Magnetic';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ContactCTA() {
  const sectionRef = useRef(null);
  const lineOneRef = useRef(null);
  const lineTwoRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineOneRef.current,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        lineTwoRef.current,
        { xPercent: 4 },
        {
          xPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      aria-label="Contact"
      className="relative overflow-hidden bg-vermilion py-24 text-ink sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        {/* Top Meta Strip */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink/25 pb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ink sm:text-[11px]">
          <span>06 / INITIATE CONTACT</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ink" />
            OPEN FOR OPPORTUNITIES
          </span>
        </div>

        {/* Oversized Kinetic Display Typography */}
        <div className="select-none overflow-hidden py-4">
          <div
            ref={lineOneRef}
            className="font-display text-[17vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[14vw] lg:text-[11.2vw]"
            style={{ willChange: 'transform' }}
          >
            LET&apos;S BUILD
          </div>
          <div
            ref={lineTwoRef}
            className="font-display text-[17vw] uppercase leading-[0.84] tracking-[-0.02em] text-ivory sm:text-[14vw] lg:text-[11.2vw] lg:text-right"
            style={{ willChange: 'transform' }}
          >
            SOMETHING.
          </div>
        </div>

        {/* Direct Interactive Email & Links */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/25 pt-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/75">
              PRIMARY EMAIL — CLICK TO COPY OR SEND
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor={copied ? 'COPIED' : 'COPY'}
                  className="group inline-flex items-center gap-3 border-2 border-ink bg-ink px-5 py-4 font-grotesk text-lg font-bold text-ivory transition-colors duration-300 hover:bg-ivory hover:text-ink sm:px-7 sm:py-5 sm:text-2xl lg:text-3xl"
                >
                  <span>{personalInfo.email}</span>
                  {copied ? (
                    <Check className="h-5 w-5 shrink-0 text-volt group-hover:text-ink" />
                  ) : (
                    <Copy className="h-5 w-5 shrink-0 opacity-70" />
                  )}
                </button>
              </Magnetic>

              <a
                href={`mailto:${personalInfo.email}`}
                data-cursor="MAIL"
                className="inline-flex h-14 items-center gap-2 border-2 border-ink px-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
              >
                <span>Open Mail</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            {copied && (
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Copied {personalInfo.email} to clipboard.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <p className="max-w-sm text-sm font-medium leading-relaxed text-ink/85 lg:text-right sm:text-[15px]">
              Hiring a Frontend Developer or Cross-Platform React Native
              engineer? Send a brief note or connect directly on LinkedIn and
              GitHub.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.22}>
                <Link
                  href="/contact"
                  data-cursor="FORM"
                  className="inline-flex items-center gap-2 bg-ivory px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-ink px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-ink px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-ivory"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
