import Link from 'next/link';
import { notFound } from 'next/navigation';
import fs from 'node:fs';
import path from 'node:path';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { SiteHeader } from '@/components/public/site-header';
import { ProjectGallery } from '@/components/public/project-gallery';

function getShots(id: string) {
  const dir = path.join(process.cwd(), 'public', 'images', id);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort()
    .map((file) => ({
      src: `/images/${id}/${file}`,
      caption:
        file
          .replace(/\.[^.]+$/, '')
          .replace(/^\d+[-_]?/, '')
          .replace(/[-_]+/g, ' ') || 'Preview',
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);
  if (!project) notFound();

  const shots = getShots(project.id);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-[var(--page)]">
        <div className="container-site pb-24 pt-12 sm:pt-16">
          <Link
            href="/#work"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--accent-text)]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to work</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--muted)]">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-medium text-[var(--accent-soft-fg)]">
                  {project.status}
                </span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[var(--fg)] sm:text-6xl">
                {project.title}
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[var(--muted)]">{project.description}</p>
          </div>

          {shots.length > 0 ? (
            <ProjectGallery title={project.title} shots={shots} />
          ) : project.url && project.url.startsWith('https://') ? (
            <div className="card-editorial mt-12 overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 text-xs text-[var(--muted)]">
                <span className="truncate font-mono">{project.url}</span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent-text)] hover:underline"
                >
                  <span>Open</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[3/4] w-full bg-white md:aspect-[16/10]">
                <iframe
                  src={project.url}
                  title={`Live preview of ${project.title}`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : project.url ? (
            <div className="card-editorial mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs font-medium text-[var(--accent-text)]">Live deployment</p>
                <p className="mt-2 font-mono text-sm text-[var(--fg)]">{project.url}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Opens directly in a new browser tab. Add screenshots to public/images/{project.id}/ to show a gallery here.
                </p>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
              >
                <span>Open live app</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="card-editorial mt-12 rounded-3xl p-10 text-center font-mono text-sm text-[var(--muted)]">
              [SAMPLE PLACEHOLDER] Add screenshots to public/images/{project.id}/ to show a gallery here.
            </div>
          )}

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <h2 className="text-xl font-bold text-[var(--fg)]">Overview</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="border-t border-[var(--line)] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Tech stack</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--fg)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
                  >
                    <span>Open live site</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    <span>View source on GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--fg)]"
                >
                  <span>Discuss a similar project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
