import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Layout } from '@/components/layout/Layout';
import { personalInfo } from '@/data/personal';
import { experiences } from '@/data/experience';
import { educations } from '@/data/education';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Magnetic } from '@/components/core/Magnetic';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-hero-reveal',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'power4.out' }
      );

      el.querySelectorAll('.about-scroll-reveal').forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: node, start: 'top 85%', once: true },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Layout
      title="About — Santhosh K | Frontend Developer"
      description="Professional background, MCA education, and frontend engineering experience of Santhosh K at Kriha IT Solutions."
    >
      <div ref={pageRef}>
        {/* Editorial Hero */}
        <section className="editorial-grid-light bg-ivory pb-20 pt-32 text-ink sm:pt-40 lg:pb-28">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
            <div className="about-hero-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
              <span className="text-vermilion">PROFILE / ABOUT SANTHOSH K</span>
              <span>{personalInfo.location}</span>
            </div>

            <h1 className="about-hero-reveal font-display text-[15vw] uppercase leading-[0.84] tracking-[-0.02em] text-ink sm:text-[11vw] lg:text-[8.2vw]">
              ENGINEERING <span className="text-vermilion">INTERFACES</span>
              <br />
              THAT PERFORM.
            </h1>

            <div className="about-hero-reveal mt-12 grid grid-cols-1 gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  QUICK DOSSIER
                </p>
                <dl className="mt-5 divide-y divide-ink/15 border-y border-ink/15 font-mono text-xs">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-stone">ROLE</dt>
                    <dd className="text-right font-semibold text-ink">Junior Software Developer</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-stone">COMPANY</dt>
                    <dd className="text-right font-semibold text-ink">Kriha IT Solutions</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-stone">EXPERIENCE</dt>
                    <dd className="text-right font-semibold text-ink">1.5+ Years</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-stone">EMAIL</dt>
                    <dd className="text-right font-semibold text-ink">
                      <a href={`mailto:${personalInfo.email}`} className="hover:text-vermilion">
                        {personalInfo.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-stone">PHONE</dt>
                    <dd className="text-right font-semibold text-ink">{personalInfo.phone}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-6 text-base leading-[1.75] text-ink/80 sm:text-lg lg:col-span-7 lg:pl-8">
                <p>{personalInfo.bio}</p>
                <p>
                  My foundation began with a B.Sc. in Computer Science followed
                  by a Master of Computer Applications (MCA) from Mass College
                  of Arts &amp; Science (Bharathidasan University, 2023). What
                  started as a focus on clean layouts quickly grew into
                  shipping multi-role web panels and React Native apps used in
                  real operations.
                </p>
                <p>
                  At <span className="font-semibold text-ink">Kriha IT Solutions</span>,
                  I progressed from Frontend Intern to Software Developer
                  Trainee and now Junior Software Developer — working across a
                  Multi-Role Logistics Platform (3 web panels + 2 bare CLI
                  mobile apps), a School &amp; College Management ERP (web
                  modules + Expo app + social feed), and an Agriculture
                  E-Commerce Platform (Next.js storefront + admin panel).
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Magnetic strength={0.22}>
                    <a
                      href={personalInfo.resumeUrl}
                      download="Santhosh_K_Resume.pdf"
                      className="inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-vermilion"
                    >
                      <ArrowDownToLine className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.22}>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                    >
                      <span>View Selected Work</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Dark Band */}
        <section className="editorial-grid-dark bg-ink py-20 text-ivory sm:py-24">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-2 border-y border-ivory/15 lg:grid-cols-4">
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`about-scroll-reveal px-4 py-8 sm:px-6 ${
                    idx % 2 === 1 ? 'border-l border-ivory/15' : ''
                  } ${idx >= 2 ? 'border-t border-ivory/15 lg:border-t-0' : ''} ${
                    idx === 2 ? 'lg:border-l lg:border-ivory/15' : ''
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-light">
                    0{idx + 1} / {stat.label}
                  </span>
                  <p className="mt-3 font-display text-4xl uppercase leading-none text-vermilion sm:text-5xl">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Career Progression */}
            <div className="mt-20">
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion">
                EXPERIENCE AT KRIHA IT SOLUTIONS
              </p>
              <div className="divide-y divide-ivory/15 border-y border-ivory/15">
                {experiences.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.period}`}
                    className="about-scroll-reveal grid grid-cols-1 gap-6 py-10 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-4">
                      <p className="font-display text-3xl uppercase text-vermilion sm:text-4xl">
                        {exp.period}
                      </p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-stone-light">
                        {exp.type} · {exp.location}
                      </p>
                    </div>
                    <div className="lg:col-span-8">
                      <h2 className="font-grotesk text-2xl font-bold text-ivory sm:text-3xl">
                        {exp.role}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-[15px]">
                        {exp.description}
                      </p>
                      <ul className="mt-5 space-y-2 border-l border-vermilion/60 pl-4 text-sm text-ivory/80">
                        {exp.achievements.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="editorial-grid-light bg-ivory py-24 text-ink">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
              <span className="text-vermilion">ACADEMIC FOUNDATION</span>
              <span>BHARATHIDASAN UNIVERSITY</span>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {educations.map((edu) => (
                <div
                  key={edu.degree}
                  className="about-scroll-reveal flex flex-col justify-between border border-ink/20 bg-paper p-8 sm:p-10"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-4xl text-vermilion">
                        {edu.period}
                      </span>
                      <span className="border border-ink/25 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                        Score: {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-6 font-grotesk text-2xl font-bold text-ink">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-stone">
                      {edu.institution} · {edu.location}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/75">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTA />
      </div>
    </Layout>
  );
}
