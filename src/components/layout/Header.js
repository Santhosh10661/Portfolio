import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownToLine } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { useLenis } from '@/components/core/SmoothScrollProvider';
import { Magnetic } from '@/components/core/Magnetic';

const navLinks = [
  { index: '01', name: 'HOME', href: '/', desc: 'Overview & Opening Sequence' },
  { index: '02', name: 'ABOUT', href: '/about', desc: 'Background, Philosophy & Education' },
  { index: '03', name: 'WORK', href: '/projects', desc: 'Production Systems & Case Studies' },
  { index: '04', name: 'CONTACT', href: '/contact', desc: 'Availability & Direct Transmission' },
];

export function Header({ darkHero = false }) {
  const router = useRouter();
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [router.asPath]);

  // Lock scroll & Lenis when overlay menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start?.();
    };
  }, [menuOpen, lenis]);

  // Escape key closes overlay
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[120] px-5 py-3.5 transition-all duration-300 sm:px-8 sm:py-4 lg:px-12 ${
          menuOpen
            ? 'border-b border-ivory/15 bg-ink text-ivory'
            : scrolled
              ? 'border-b border-ink/15 bg-ivory/95 text-ink backdrop-blur-md'
              : darkHero
                ? 'border-b border-transparent bg-transparent text-ivory'
                : 'border-b border-transparent bg-transparent text-ink'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Wordmark */}
          <Magnetic strength={0.2}>
            <Link
              href="/"
              data-cursor="HOME"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex items-baseline gap-1 font-grotesk text-sm font-bold uppercase tracking-[0.14em] sm:text-base"
            >
              <span>SANTHOSH</span>
              <span className="text-vermilion transition-transform duration-300 group-hover:scale-125">
                K.
              </span>
            </Link>
          </Magnetic>

          {/* Center Minimal Meta (Desktop) */}
          <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-[0.2em] md:flex">
            <span className="opacity-75">CHENNAI, IN</span>
            <span className="opacity-35">/</span>
            <span className="tabular-nums opacity-75">{istTime || 'IST'}</span>
            <span className="opacity-35">/</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
              <span>AVAILABLE</span>
            </span>
          </div>

          {/* Right Quick Actions + Unconventional Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={personalInfo.resumeUrl}
              download="Santhosh_K_Resume.pdf"
              data-cursor="CV"
              className="editorial-link hidden font-mono text-[11px] uppercase tracking-[0.18em] sm:inline-block"
            >
              RESUME
            </a>

            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
                className={`inline-flex items-center gap-2.5 border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                  menuOpen || (darkHero && !scrolled)
                    ? 'border-ivory/40 hover:bg-ivory hover:text-ink'
                    : 'border-ink/35 hover:bg-ink hover:text-ivory'
                }`}
              >
                <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
                <span
                  className={`inline-block font-grotesk text-sm leading-none transition-transform duration-500 ease-editorial ${
                    menuOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Takeover Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Primary navigation"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.65, ease: [0.87, 0, 0.13, 1] }}
            className="editorial-grid-dark fixed inset-0 z-[110] flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-5 pt-16 text-ivory sm:px-10 sm:pb-6 lg:px-14 lg:pt-20"
          >
            {/* Main Oversized Navigation List */}
            <div className="my-auto grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-stone-light">
                  INDEX / NAVIGATION
                </p>
                <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
                  {navLinks.map((item, idx) => {
                    const isActive =
                      item.href === '/'
                        ? router.pathname === '/'
                        : router.pathname.startsWith(item.href);

                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.1 + idx * 0.05,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          data-cursor="OPEN"
                          className="group flex items-baseline justify-between gap-4 py-2.5 sm:py-3"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-7">
                            <span
                              className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                                isActive || hoveredIndex === idx
                                  ? 'text-vermilion'
                                  : 'text-stone-light'
                              }`}
                            >
                              {item.index}
                            </span>
                            <span
                              className={`font-display text-4xl uppercase leading-[0.88] transition-all duration-300 ease-editorial sm:text-5xl lg:text-[4.5rem] ${
                                isActive
                                  ? 'text-vermilion'
                                  : hoveredIndex !== null && hoveredIndex !== idx
                                    ? 'text-ivory/30'
                                    : 'text-ivory group-hover:translate-x-3 group-hover:text-vermilion'
                              }`}
                            >
                              {item.name}
                            </span>
                          </div>
                          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-stone-light transition-colors group-hover:text-ivory md:inline-block">
                            {item.desc}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              {/* Right Column Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-5 lg:col-span-4 lg:pl-10"
              >
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light">
                    DIRECT CONTACT
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="editorial-link font-grotesk text-lg font-medium text-ivory hover:text-vermilion"
                  >
                    {personalInfo.email}
                  </a>
                  <p className="mt-1 font-mono text-xs text-stone-light">
                    {personalInfo.phone}
                  </p>
                </div>

                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-stone-light">
                    CHANNELS
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-ivory/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:border-vermilion hover:bg-vermilion"
                    >
                      <span>LINKEDIN</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-ivory/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:border-vermilion hover:bg-vermilion"
                    >
                      <span>GITHUB</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div>
                  <a
                    href={personalInfo.resumeUrl}
                    download="Santhosh_K_Resume.pdf"
                    className="inline-flex items-center gap-2.5 bg-vermilion px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-ink"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Bottom Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-light">
              <span>{personalInfo.location}</span>
              <span className="inline-flex items-center gap-2 text-ivory">
                <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                OPEN FOR FRONTEND OPPORTUNITIES
              </span>
              <span>© {new Date().getFullYear()} SANTHOSH K</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
