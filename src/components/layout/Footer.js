import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { useLenis } from '@/components/core/SmoothScrollProvider';
import { Magnetic } from '@/components/core/Magnetic';

export function Footer() {
  const lenis = useLenis();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-ink text-ivory">
      <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        {/* Top Multi-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-14 md:grid-cols-12">
          {/* Col 1: Identity */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-4xl uppercase leading-none tracking-tight text-ivory sm:text-5xl"
            >
              SANTHOSH <span className="text-vermilion">K.</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-light">
              Frontend Developer based in Chennai, India — engineering
              production web platforms and cross-platform mobile apps with
              React.js, Next.js, and React Native.
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/80">
              <span className="h-2 w-2 rounded-full bg-volt" />
              <span>Available for Frontend &amp; Cross-Platform Roles</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-2">
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light">
              INDEX
            </h3>
            <ul className="space-y-2.5 font-grotesk text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Work', href: '/projects' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="editorial-link text-ivory/85 transition-colors hover:text-vermilion"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download="Santhosh_K_Resume.pdf"
                  className="editorial-link text-ivory/85 transition-colors hover:text-vermilion"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Selected Work */}
          <div className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light">
              SELECTED WORK
            </h3>
            <ul className="space-y-2.5 font-grotesk text-sm">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group inline-flex items-center gap-1.5 text-ivory/85 transition-colors hover:text-vermilion"
                  >
                    <span className="editorial-link">{p.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Connect + Back To Top */}
          <div className="flex flex-col justify-between gap-8 md:col-span-2 md:items-end">
            <div className="md:text-right">
              <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light">
                SOCIAL
              </h3>
              <ul className="space-y-2.5 font-grotesk text-sm">
                <li>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-ivory/85 transition-colors hover:text-vermilion"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-ivory/85 transition-colors hover:text-vermilion"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="editorial-link text-ivory/85 transition-colors hover:text-vermilion"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="TOP"
                aria-label="Scroll back to top"
                className="inline-flex h-14 w-14 items-center justify-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-vermilion hover:bg-vermilion"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-light sm:flex-row sm:items-center">
          <span>© {year} SANTHOSH K — ALL RIGHTS RESERVED</span>
          <span>DESIGNED &amp; ENGINEERED IN CHENNAI, INDIA</span>
          <span className="text-ivory/60">NEXT.JS · GSAP · LENIS</span>
        </div>
      </div>
    </footer>
  );
}
