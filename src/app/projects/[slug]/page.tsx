import Link from 'next/link';
import fs from 'node:fs';
import path from 'node:path';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { SiteHeader } from '@/components/public/site-header';
import { ProjectGallery } from '@/components/public/project-gallery';

function getShots(id: string) {
  const dir = path.join(process.cwd(), 'public', 'images', id);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort()
    .map((file) => ({
      src: `/images/${id}/${file}`,
      caption: file.replace(/\.[^.]+$/, '').replace(/^\d+[-_]?/, '').replace(/[-_]+/g, ' ') || 'Preview',
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug) ?? projects[0];
  const shots = getShots(project.id);
  return <main className="min-h-screen bg-ink-950"><SiteHeader /><div className="container-site pb-24 pt-36"><Link href="/#work" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-white/45 transition hover:text-accent-300"><ArrowLeft size={14} /> Back to work</Link><div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px] lg:items-end"><div><p className="font-mono text-[10px] uppercase tracking-[.3em] text-accent-300">{project.category} / {project.year}</p><h1 className="mt-6 max-w-4xl text-6xl font-extrabold leading-[.92] tracking-[-.07em] text-white md:text-8xl">{project.title}</h1></div><p className="max-w-xs text-sm leading-7 text-white/50">{project.description}</p></div>{shots.length > 0 ? <ProjectGallery title={project.title} shots={shots} /> : project.url ? <div className="mt-16 overflow-hidden rounded border border-white/10 bg-ink-800"><div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 text-xs text-white/70"><span className="truncate font-mono">{project.url}</span></div><div className="aspect-[3/4] w-full bg-white md:aspect-[16/10]"><iframe src={project.url} title={`Live preview of ${project.title}`} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" className="h-full w-full border-0" /></div></div> : <div className="mt-16 aspect-[1.9] overflow-hidden rounded bg-gradient-to-br from-[#1d3448] via-[#3b9fb9] to-[#c7e9dd] shadow-glow"><div className="grid h-full place-items-center text-7xl font-black tracking-[-.08em] text-white/25">{project.title.split(' ')[0]}</div></div>}<div className="mt-16 grid gap-12 lg:grid-cols-[1fr_320px]"><div>{project.summary ? <p className="max-w-2xl text-2xl leading-10 text-white/80">{project.summary}</p> : <><p className="max-w-2xl text-2xl leading-10 text-white/80">A focused case study exploring how thoughtful design and a clear product strategy can make everyday experiences feel effortless.</p><p className="mt-8 max-w-2xl text-base leading-8 text-white/45">From early research and framing through prototyping and final delivery, every decision was made to bring clarity to the experience and confidence to the people using it.</p></>}</div><div className="border-t border-white/10 pt-5"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/30">Disciplines</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/60">{tag}</span>)}</div>{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded border border-accent-400/60 px-4 py-3 text-sm font-semibold text-accent-300 transition hover:bg-accent-400 hover:text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300">Open the live site (opens in a new tab)</a>}</div></div><Link href="/#contact" className="mt-20 inline-flex items-center gap-2 rounded-full bg-accent-400 px-5 py-3 font-mono text-[10px] uppercase tracking-[.2em] text-ink-950 transition hover:bg-accent-300">Have a similar project? <ArrowUpRight size={14} /></Link></div></main>;
}
