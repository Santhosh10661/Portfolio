import { useEffect, useState, useCallback } from 'react';
import { Inter, Space_Grotesk, Anton, JetBrains_Mono } from 'next/font/google';
import { useRouter } from 'next/router';
import { AnimatePresence, motion } from 'framer-motion';
import '@/styles/globals.css';
import { SmoothScrollProvider } from '@/components/core/SmoothScrollProvider';
import { CustomCursor } from '@/components/core/CustomCursor';
import { Preloader } from '@/components/core/Preloader';
import { ScrollProgress } from '@/components/core/ScrollProgress';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const anton = Anton({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    // Enable custom cursor body class on desktop fine pointer devices
    if (typeof window === 'undefined') return;
    const isFine =
      window.matchMedia('(pointer: fine)').matches &&
      window.innerWidth >= 1024;
    if (isFine) {
      document.body.classList.add('has-custom-cursor');
    }
    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  // Skip loader entirely on non-home routes or if already seen in this session
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seen = sessionStorage.getItem('sk_intro_seen') === '1';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced || router.pathname !== '/') {
      setIntroDone(true);
    }
  }, [router.pathname]);

  return (
    <div
      className={`${inter.variable} ${spaceGrotesk.variable} ${anton.variable} ${jetbrainsMono.variable} font-sans`}
    >
      {/* Subtle tactile film grain over entire experience */}
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none fixed inset-0 z-[90] opacity-[0.04]"
      />

      {!introDone && router.pathname === '/' && (
        <Preloader onComplete={handleIntroComplete} />
      )}

      <CustomCursor />
      <ScrollProgress />

      <SmoothScrollProvider>
        <AnimatePresence mode="wait">
          <motion.div
            key={router.asPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
          >
            <Component {...pageProps} introDone={introDone} />
          </motion.div>
        </AnimatePresence>
      </SmoothScrollProvider>
    </div>
  );
}
