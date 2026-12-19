import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Magnetic } from '@/components/core/Magnetic';

export default function Custom404() {
  return (
    <Layout
      title="404 — Page Not Found | Santhosh K"
      description="The requested page could not be found."
      darkHero
    >
      <section className="editorial-grid-dark flex min-h-[85svh] items-center bg-ink px-6 py-28 text-ivory sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-vermilion">
            ERROR / ROUTE NOT FOUND
          </p>
          <h1 className="mt-4 font-display text-[36vw] uppercase leading-[0.8] text-ivory sm:text-[26vw] lg:text-[18vw]">
            4<span className="text-vermilion">0</span>4
          </h1>
          <p className="mt-6 max-w-md font-grotesk text-lg text-stone-light sm:text-xl">
            This page doesn&apos;t exist in the current index. Head back to the
            opening screen or browse my selected work.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.22}>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-vermilion px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back Home</span>
              </Link>
            </Magnetic>
            <Magnetic strength={0.22}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ivory hover:text-ink"
              >
                <span>View Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </Layout>
  );
}
