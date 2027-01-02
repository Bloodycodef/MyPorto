import Link from 'next/link';
import fs from 'node:fs';
import path from 'node:path';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/data';
import { LivePreview } from '@/components/public/live-preview';

function FallbackVisual({ title }: { title: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-[var(--page)] p-6 text-center" aria-hidden="true">
      <p className="font-mono text-sm text-[var(--muted)]">{title}</p>
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const dir = path.join(process.cwd(), 'public', 'images', project.id);
  const cover = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((file) => /\.(jpe?g|png|webp)$/i.test(file)).sort()[0]
    : undefined;

  if (featured) {
    return (
      <article className="card-editorial overflow-hidden rounded-3xl lg:grid lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--page)] lg:aspect-auto lg:min-h-[360px] lg:border-b-0 lg:border-r">
          {cover ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={`/images/${project.id}/${cover}`}
              alt={`${project.title} preview`}
              width={1440}
              height={900}
              className="h-full w-full object-cover object-top transition duration-500 ease-out hover:scale-[1.03]"
            />
          ) : project.url && project.url.startsWith('https://') ? (
            <LivePreview url={project.url} title={project.title} />
          ) : (
            <FallbackVisual title={project.title} />
          )}
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--muted)]">
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-medium text-[var(--accent-soft-fg)]">
                {project.status}
              </span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{project.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[var(--line)] bg-[var(--page)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
              >
                <span>Open live demo</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--page)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              <span>Case study</span>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link
      href={`/projects/${project.id}`}
      className="card-editorial group flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--page)]">
        {cover ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={`/images/${project.id}/${cover}`}
            alt={`${project.title} preview`}
            width={1440}
            height={900}
            className="h-full w-full object-cover object-top transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : project.url && project.url.startsWith('https://') ? (
          <LivePreview url={project.url} title={project.title} />
        ) : (
          <FallbackVisual title={project.title} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
            <span
              className={`rounded-full px-2.5 py-0.5 font-medium ${
                project.isSample
                  ? 'border border-[var(--line)] bg-[var(--page)] text-[var(--muted)]'
                  : 'bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
              }`}
            >
              {project.status}
            </span>
            <span>
              {project.category} · {project.year}
            </span>
          </div>
          <h3 className="mt-4 text-xl font-bold tracking-tight text-[var(--fg)] transition group-hover:text-[var(--accent-text)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[var(--line)] bg-[var(--page)] px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
