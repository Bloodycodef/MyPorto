import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Layers, MapPin, MessageCircle, Phone } from 'lucide-react';
import { experience, profile, projects, skills, techStack } from '@/lib/data';
import { SiteHeader } from '@/components/public/site-header';
import { ProjectCard } from '@/components/public/project-card';
import { ProfilePhoto } from '@/components/public/profile-photo';

function SkillIllustration({ id }: { id: string }) {
  if (id === 'fullstack') {
    return (
      <div className="relative h-32 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080d14] p-3.5" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-accent-400/70" />
        </div>
        <div className="mt-3 grid grid-cols-[1.2fr_0.8fr] gap-3">
          <div className="space-y-2 font-mono text-[10px] leading-4 text-accent-300/80">
            <div className="h-2 w-4/5 rounded bg-accent-400/25" />
            <div className="h-2 w-3/5 rounded bg-white/15" />
            <div className="h-2 w-11/12 rounded bg-accent-400/20" />
            <div className="h-2 w-2/3 rounded bg-white/15" />
          </div>
          <div className="flex flex-col justify-between gap-2">
            <div className="rounded border border-accent-400/30 bg-accent-400/10 px-2 py-1 font-mono text-[9px] text-accent-300">API / DB</div>
            <div className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9px] text-white/75">UI / App</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative grid h-32 w-full place-items-center overflow-hidden rounded-xl border border-white/10 bg-[#080d14]" aria-hidden="true">
      <div className="grid-texture absolute inset-0 opacity-70" />
      <div className="absolute size-24 rounded-full bg-accent-400/20 blur-2xl" />
      <svg viewBox="0 0 260 110" className="relative h-full w-full" fill="none">
        <g stroke="#38d6a7" strokeOpacity="0.45" strokeWidth="1.2">
          <path d="M55 32 H95 V55 H108" />
          <path d="M55 78 H95 V55 H108" />
          <path d="M205 32 H165 V55 H152" />
          <path d="M205 78 H165 V55 H152" />
        </g>
        <rect x="108" y="34" width="44" height="42" rx="10" fill="#0d1b22" stroke="#38d6a7" strokeWidth="1.5" />
        <text x="130" y="60" textAnchor="middle" fill="#7de2c3" fontSize="14" fontWeight="700" fontFamily="monospace">AI</text>
        <rect x="33" y="20" width="24" height="24" rx="6" fill="#0e1622" stroke="rgba(255,255,255,0.2)" />
        <rect x="33" y="66" width="24" height="24" rx="6" fill="#0e1622" stroke="rgba(255,255,255,0.2)" />
        <rect x="203" y="20" width="24" height="24" rx="6" fill="#0e1622" stroke="rgba(255,255,255,0.2)" />
        <rect x="203" y="66" width="24" height="24" rx="6" fill="#0e1622" stroke="rgba(255,255,255,0.2)" />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        {/* Hero */}
        <section className="relative border-b border-white/10 pt-[76px]">
          <div className="grid-texture pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />
          <div
            className="pointer-events-none absolute right-[8%] top-20 h-[420px] w-[420px] rounded-full bg-accent-400/15 blur-[140px]"
            aria-hidden="true"
          />

          <div className="container-site relative grid items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-[#0d1a1f]/90 px-4 py-1.5 font-mono text-xs uppercase tracking-[.16em] text-white">
                  Hello, I&apos;m Wahyu
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[.14em] text-accent-300">
                  <span className="size-2 rounded-full bg-accent-400" aria-hidden="true" />
                  {profile.availability}
                </span>
              </div>

              <h1 className="mt-7 text-[clamp(2.5rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] tracking-[-.045em] text-white">
                Fullstack Developer Building Web Apps &amp;{' '}
                <span className="text-accent-400 drop-shadow-[0_0_26px_rgba(56,214,167,0.3)]">
                  AI Automation.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                {profile.bio}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-accent-400 px-6 py-3 text-sm font-bold text-ink-950 shadow-[0_0_28px_-4px_rgba(56,214,167,0.55)] transition hover:bg-accent-300"
                >
                  <span>Let&apos;s Build Together</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>

                <Link
                  href="#work"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  View My Work
                </Link>

                <ul aria-label="Core technologies" className="flex max-w-[260px] flex-wrap gap-1.5">
                  {techStack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 grid gap-4 rounded-2xl border border-white/10 bg-[#0d141e]/85 p-4 backdrop-blur-md sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-400/10 text-accent-300" aria-hidden="true">
                    <BriefcaseBusiness size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/65">{profile.currentRole}</p>
                    <p className="truncate text-sm font-semibold text-white">@ {profile.currentCompany}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-white/10 sm:pl-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-400/10 text-accent-300" aria-hidden="true">
                    <MapPin size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/65">Based in</p>
                    <p className="truncate text-sm font-semibold text-white">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-white/10 sm:pl-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-400/10 text-accent-300" aria-hidden="true">
                    <Layers size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/65">Focus</p>
                    <p className="truncate text-sm font-semibold text-white">Web Apps &amp; AI</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full">
              <ProfilePhoto name={profile.name} />
            </div>
          </div>
        </section>

        {/* 01 / Selected work */}
        <section id="work" className="relative border-b border-white/10 py-24 lg:py-28">
          <div className="grid-texture pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
          <div className="container-site relative">
            <span className="inline-flex rounded-full border border-accent-400/35 bg-accent-400/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[.2em] text-accent-300">
              01 / Selected Work
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-[-.04em] text-white sm:text-5xl">
              A few things I&apos;ve made.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}

              <div className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#0d131d]/60 p-8">
                <div>
                  <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/75">
                    More work coming soon
                  </span>
                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                    Have a web app or AI workflow in mind?
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                    Additional case studies are being prepared. Reach out on WhatsApp if you want to see private work samples or discuss a new build.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-accent-400/45 bg-accent-400/10 px-5 py-2.5 text-sm font-semibold text-accent-300 transition hover:bg-accent-400 hover:text-ink-950"
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / About & Experience */}
        <section id="about" className="border-b border-white/10 bg-[#090e16] py-24 lg:py-28">
          <div className="container-site grid gap-14 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <span className="inline-flex rounded-full border border-accent-400/35 bg-accent-400/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[.2em] text-accent-300">
                02 / About Me
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-.04em] text-white sm:text-5xl">
                I build the product and the automation around it.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/75">
                I&apos;m a fullstack developer based in Karangasem, Bali. I build web applications from database to interface, and create AI automation systems that save teams time on repetitive tasks.
              </p>
            </div>

            <div>
              <div className="grid gap-5 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="rounded-2xl border border-white/10 bg-[#0d141f] p-5"
                  >
                    <SkillIllustration id={skill.id} />
                    <h3 className="mt-5 text-lg font-bold text-white">{skill.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/75">{skill.description}</p>
                  </div>
                ))}
              </div>

              <div id="experience" className="mt-10 scroll-mt-24">
                <p className="font-mono text-xs uppercase tracking-[.22em] text-white/65">Experience</p>
                <div className="mt-4 space-y-4">
                  {experience.map((item) => (
                    <div
                      key={`${item.company}-${item.role}`}
                      className="rounded-2xl border border-white/10 bg-[#0d141f] p-6"
                    >
                      <div className="grid gap-4 sm:grid-cols-[175px_1fr]">
                        <span className="font-mono text-xs text-white/70">{item.period}</span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="size-2 rounded-full bg-accent-400" aria-hidden="true" />
                            <h3 className="text-base font-bold text-white">
                              {item.role} @{' '}
                              <span className="rounded-md border border-accent-400/35 bg-accent-400/10 px-2 py-0.5 text-sm font-semibold text-accent-300">
                                {item.company}
                              </span>
                            </h3>
                          </div>
                          <p className="mt-1.5 text-xs text-white/65">{item.location}</p>
                          <p className="mt-3 text-sm leading-6 text-white/80">{item.body}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-white/75"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Get in touch */}
        <section id="contact" className="relative py-24 lg:py-28">
          <div
            className="pointer-events-none absolute right-[10%] top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-accent-400/15 blur-[130px]"
            aria-hidden="true"
          />
          <div className="container-site relative">
            <span className="inline-flex rounded-full border border-accent-400/35 bg-accent-400/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[.2em] text-accent-300">
              03 / Get in Touch
            </span>
            <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-.04em] text-white sm:text-5xl">
              Have something to build? Let&apos;s make it happen.
            </h2>

            <div className="mt-10 overflow-hidden rounded-3xl border border-accent-400/30 bg-gradient-to-br from-[#0e1722] via-[#102c28] to-[#2bc492] p-8 shadow-card md:p-12">
              <h3 className="max-w-xl text-3xl font-extrabold leading-[1.06] tracking-[-.04em] text-white sm:text-5xl">
                Have something to build? Message me.
              </h3>

              <div className="mt-7">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-accent-400 px-6 py-3 text-sm font-bold text-ink-950 shadow-[0_0_24px_-4px_rgba(56,214,167,0.6)] transition hover:bg-accent-300"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/15 pt-6 text-sm text-white/90 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                  >
                    <Phone size={15} className="text-accent-300" aria-hidden="true" />
                    <span>{profile.phone} (WhatsApp)</span>
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-accent-300" aria-hidden="true" />
                    <span>{profile.location} (GMT+8)</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070b11] py-8">
        <div className="container-site flex flex-col items-center justify-between gap-3 text-xs text-white/65 sm:flex-row">
          <span>© 2026 Wahyu Saputra · Fullstack &amp; AI Automation</span>
          <span className="font-mono tracking-wide text-white/75">WS / PORTFOLIO</span>
        </div>
      </footer>
    </>
  );
}
