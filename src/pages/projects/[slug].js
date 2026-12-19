import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { projects } from '@/data/projects';
import { EditorialProjectVisual } from '@/components/ui/EditorialProjectVisual';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Magnetic } from '@/components/core/Magnetic';

export default function ProjectDetailPage({ project, nextProject }) {
  if (!project) return null;

  return (
    <Layout
      title={`${project.title} — Case Study | Santhosh K`}
      description={project.summary}
    >
      <article className="editorial-grid-light bg-ivory pt-28 text-ink sm:pt-36">
        <div className="mx-auto max-w-[1600px] px-6 pb-24 sm:px-10 lg:px-14">
          {/* Back link */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            <Link
              href="/projects"
              data-cursor="BACK"
              className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-vermilion"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>All Projects</span>
            </Link>
            <span>
              {project.tier} · {project.timeline}
            </span>
          </div>

          {/* Title Spread */}
          <header className="mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-vermilion">
              {project.category}
            </p>
            <h1 className="mt-3 max-w-5xl font-display text-[12vw] uppercase leading-[0.88] tracking-[-0.02em] text-ink sm:text-[8.5vw] lg:text-[6.2vw]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl font-grotesk text-lg font-medium text-ink/75 sm:text-2xl">
              {project.tagline}
            </p>
          </header>

          {/* Architectural Meta Strip */}
          <div className="mb-14 grid grid-cols-2 border-y border-ink/15 lg:grid-cols-4">
            <div className="py-5 pr-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-stone">
                ROLE
              </span>
              <span className="mt-1 block font-grotesk text-sm font-bold text-ink">
                {project.role}
              </span>
            </div>
            <div className="border-l border-ink/15 py-5 pl-4 pr-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-stone">
                DOMAIN
              </span>
              <span className="mt-1 block font-grotesk text-sm font-bold text-ink">
                {project.client || 'Independent'}
              </span>
            </div>
            <div className="border-t border-ink/15 py-5 pr-4 lg:border-l lg:border-t-0 lg:pl-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-stone">
                STATUS
              </span>
              <span className="mt-1 block font-grotesk text-sm font-bold text-vermilion">
                {project.deploymentStatus}
              </span>
            </div>
            <div className="border-l border-t border-ink/15 py-5 pl-4 lg:border-t-0">
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-stone">
                SOURCE
              </span>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-grotesk text-sm font-bold text-ink hover:text-vermilion"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="mt-1 block font-grotesk text-sm font-bold text-stone">
                  Proprietary (Private)
                </span>
              )}
            </div>
          </div>

          {/* Interactive Role Specimen */}
          <div className="mb-20">
            <EditorialProjectVisual slug={project.slug} dark />
          </div>

          {/* Case Study Body */}
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-8">
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion">
                  01 / OVERVIEW
                </h2>
                <p className="mt-4 text-base leading-[1.8] text-ink/80 sm:text-lg">
                  {project.description}
                </p>
              </div>

              {project.architecture && (
                <div>
                  <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion">
                    02 / ARCHITECTURE BREAKDOWN
                  </h2>
                  <div className="mt-6 grid grid-cols-1 divide-y divide-ink/15 border border-ink/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {project.architecture.map((arch) => (
                      <div key={arch.name} className="bg-paper p-6">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">
                          {arch.tech}
                        </span>
                        <h3 className="mt-2 font-grotesk text-lg font-bold text-ink">
                          {arch.name}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-sm">
                          {arch.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion">
                  03 / CONTRIBUTIONS &amp; HIGHLIGHTS
                </h2>
                <ul className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-5 py-4 text-sm leading-relaxed text-ink/85 sm:text-base"
                    >
                      <span className="font-mono text-xs text-vermilion">
                        0{i + 1}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Spec Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-ink/20 bg-paper p-7">
                <p className="border-b border-ink/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                  KEY METRICS
                </p>
                <div className="divide-y divide-ink/15">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                        {m.label}
                      </span>
                      <span className="font-display text-2xl uppercase text-vermilion">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-ink/15 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                    STACK
                  </p>
                  <p className="font-mono text-[11px] leading-relaxed text-ink">
                    {project.tags.join(' / ')}
                  </p>
                </div>

                <div className="mt-8">
                  <Magnetic strength={0.2} className="w-full">
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 bg-ink px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-vermilion"
                    >
                      <span>Discuss This Architecture</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project Bridge */}
          {nextProject && (
            <div className="mt-24 border-t border-ink/20 pt-12">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
                NEXT CASE STUDY
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                data-cursor="NEXT"
                className="group mt-3 flex flex-wrap items-center justify-between gap-6"
              >
                <span className="font-display text-4xl uppercase leading-none text-ink transition-colors group-hover:text-vermilion sm:text-6xl lg:text-7xl">
                  {nextProject.title}
                </span>
                <span className="inline-flex h-16 w-16 items-center justify-center border border-ink text-ink transition-all duration-300 group-hover:bg-vermilion group-hover:border-vermilion group-hover:text-ivory">
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </article>
      <ContactCTA />
    </Layout>
  );
}

export async function getStaticPaths() {
  return {
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const idx = projects.findIndex((p) => p.slug === params.slug);
  const project = idx >= 0 ? projects[idx] : null;
  const nextProject =
    idx >= 0 ? projects[(idx + 1) % projects.length] : null;

  return {
    props: {
      project,
      nextProject,
    },
  };
}
