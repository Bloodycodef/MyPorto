import Link from 'next/link';
import fs from 'node:fs';
import path from 'node:path';
import type { projects } from '@/lib/data';
import { LivePreview } from '@/components/public/live-preview';

type Project = (typeof projects)[number];
const gradients = [
  'from-[#112730] via-[#154549] to-[#2ea885]',
  'from-[#261a24] via-[#6e3531] to-[#c47a44]',
];

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const dir = path.join(process.cwd(), 'public', 'images', project.id);
  const cover = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((file) => /\.(jpe?g|png|webp)$/i.test(file)).sort()[0]
    : undefined;

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d131d]/90 transition duration-300 hover:border-accent-400/45 hover:bg-[#101826]"
    >
      <div className="p-3 pb-0">
        <div className={`relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br ${gradients[index % gradients.length]}`}>
          {cover && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={`/images/${project.id}/${cover}`}
              alt={`${project.title} preview`}
              width={1440}
              height={900}
              className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          )}
          {!cover && project.url && <LivePreview url={project.url} title={project.title} />}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <div className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-[#070b11]/85 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
            {project.tags.join(' · ')}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold tracking-tight text-white transition group-hover:text-accent-300">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-white/65">
            {project.category} · {project.year}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/75">{project.description}</p>
      </div>
    </Link>
  );
}
