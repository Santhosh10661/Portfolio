import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layout } from '@/components/layout/Layout';
import { Hero } from '@/components/sections/Hero';
import { AboutSnapshot } from '@/components/sections/AboutSnapshot';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Skills } from '@/components/sections/Skills';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { ContactCTA } from '@/components/sections/ContactCTA';

export default function HomePage({ introDone }) {
  useEffect(() => {
    if (!introDone || typeof window === 'undefined') return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(t);
  }, [introDone]);

  return (
    <Layout>
      <Hero introDone={introDone} />
      <AboutSnapshot />
      <FeaturedProjects />
      <Skills />
      <ExperienceTimeline />
      <ContactCTA />
    </Layout>
  );
}
