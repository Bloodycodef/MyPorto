import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Award, BookOpen, GraduationCap, MessageCircle } from 'lucide-react';
import { certifications, education, experience, profile, projects, services, socials } from '@/lib/data';
import { getGitHubActivity } from '@/lib/github';
import { getInitialActivities } from '@/lib/activity';
import { SiteHeader } from '@/components/public/site-header';
import { ProfilePhoto } from '@/components/public/profile-photo';
import { ProjectCard } from '@/components/public/project-card';
import { GitHubActivity } from '@/components/public/github-activity';
import { ActivityGallery } from '@/components/public/activity-gallery';
import { Reveal } from '@/components/public/reveal';
import { TypingHeadline } from '@/components/public/typing-headline';
import { ContactIcon } from '@/components/public/contact-icon';

export default async function Home() {
  const githubData = await getGitHubActivity(profile.githubUsername);
  const initialActivities = getInitialActivities();
  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const otherProjects = projects.filter((p) => p.id !== featuredProject.id);

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        {/* Hero */}
        <section className="border-b border-[var(--line)] py-14 lg:py-20">
          <div className="container-site">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-soft-fg)]">
                  <span>{profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {profile.currentRole} at {profile.currentCompany}
                  </span>
                </p>

                <TypingHeadline text="I build web and mobile apps that cut repetitive work." />

                <p
                  className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
                  style={{ animationDelay: '130ms' }}
                >
                  {profile.bio}
                </p>

                <div
                  className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
                  style={{ animationDelay: '190ms' }}
                >
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)]"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <Link
                    href="#work"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--fg)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    See my work
                  </Link>
                </div>

                <ul
                  aria-label="Social links"
                  className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium text-[var(--muted)]"
                  style={{ animationDelay: '240ms' }}
                >
                  {socials.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        className="group inline-flex items-center gap-1.5 transition hover:text-[var(--accent-text)]"
                      >
                        <ContactIcon kind={item.kind} size={15} />
                        <span>{item.name}</span>
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '160ms' }}>
                <ProfilePhoto name={profile.name} />
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-20 border-b border-[var(--line)] py-16 lg:py-24">
          <div className="container-site">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                  Selected Work
                </h2>
                <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
                  Live web applications alongside sample placeholders for Flutter POS and AI workflow systems.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 space-y-6">
              {featuredProject && (
                <Reveal delay={60}>
                  <ProjectCard project={featuredProject} featured />
                </Reveal>
              )}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 90}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live GitHub Activity */}
        <Reveal>
          <GitHubActivity data={githubData} />
        </Reveal>

        {/* Services */}
        <section className="border-b border-[var(--line)] py-16 lg:py-24">
          <div className="container-site">
            <Reveal>
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                    What I Build
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                    Connected web platforms, Flutter mobile tools, and AI automation pipelines designed to work together cleanly.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <div className="card-editorial group overflow-hidden rounded-3xl">
                    <Image
                      src="/images/services-architecture.jpg"
                      alt="Connected web, mobile, and AI automation architecture visual"
                      width={1280}
                      height={720}
                      sizes="(min-width: 1024px) 680px, 100vw"
                      className="aspect-[16/9] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {services.map((service, index) => (
                <Reveal key={service.id} delay={index * 90}>
                  <div className="border-t border-[var(--line)] pt-6 transition hover:border-[var(--accent)]">
                    <h3 className="text-xl font-bold text-[var(--fg)]">{service.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{service.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs font-medium text-[var(--accent-text)]">
                      {service.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Activity Photo Log */}
        <section id="activity" className="scroll-mt-20 border-b border-[var(--line)] py-16 lg:py-24">
          <div className="container-site">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                  Activity
                </h2>
                <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
                  Snapshots of daily development, AI automation experiments, and server deployments.
                </p>
              </div>
            </Reveal>

            <div className="mt-10">
              <ActivityGallery initialItems={initialActivities} />
            </div>
          </div>
        </section>

        {/* Experience & About */}
        <section id="experience" className="scroll-mt-20 border-b border-[var(--line)] py-16 lg:py-24">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                    About &amp; Experience
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                    I enjoy turning messy day-to-day operations into simple software: clear interfaces, reliable APIs, and small automations that save teams hours every week.
                  </p>
                  <figure className="card-editorial mt-8 overflow-hidden rounded-3xl">
                    <Image
                      src="/images/workspace-editorial.jpg"
                      alt="Minimalist developer workspace setup"
                      width={1280}
                      height={720}
                      sizes="(min-width: 1024px) 460px, 100vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="border-t border-[var(--line)] px-4 py-2.5 font-mono text-xs text-[var(--muted)]">
                      Sample workspace visual · Replace with your own photo anytime
                    </figcaption>
                  </figure>
                </div>
              </Reveal>
            </div>

            <div className="relative pl-6 before:absolute before:bottom-3 before:left-[5px] before:top-3 before:w-px before:bg-[var(--line)] lg:col-span-7">
              <div className="space-y-6">
                {experience.map((item, index) => (
                  <Reveal key={`${item.company}-${item.role}`} delay={index * 90}>
                    <article className="card-editorial group relative rounded-3xl p-6 hover:-translate-y-0.5">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[25px] top-7 size-3 rounded-full border-2 border-[var(--page)] transition ${
                          index === 0
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--line-hover)] group-hover:bg-[var(--accent)]'
                        }`}
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-bold text-[var(--fg)]">
                          {item.role}{' '}
                          <span className="font-normal text-[var(--muted)]">at {item.company}</span>
                        </h3>
                        <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-1 font-mono text-xs text-[var(--muted)]">{item.location}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg)]">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-[var(--line)] bg-[var(--page)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="scroll-mt-20 border-b border-[var(--line)] py-16 lg:py-24">
          <div className="container-site">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
                    <GraduationCap size={20} aria-hidden="true" />
                    <span className="font-mono text-xs font-medium uppercase tracking-wider">
                      Academic &amp; Learning
                    </span>
                  </div>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                    Education
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                    Formal education background, computer science coursework, and applied training. Entries marked Sample can be swapped with your real school details in{' '}
                    <span className="font-mono text-sm text-[var(--fg)]">src/lib/data.ts</span>.
                  </p>
                </Reveal>
              </div>

              <div className="relative pl-6 before:absolute before:bottom-3 before:left-[5px] before:top-3 before:w-px before:bg-[var(--line)] lg:col-span-7">
                <div className="space-y-6">
                  {education.map((item, index) => (
                    <Reveal key={item.id} delay={index * 90}>
                      <article className="card-editorial group relative rounded-3xl p-6 hover:-translate-y-0.5">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[25px] top-7 size-3 rounded-full border-2 border-[var(--page)] transition ${
                            index === 0
                              ? 'bg-[var(--accent)]'
                              : 'bg-[var(--line-hover)] group-hover:bg-[var(--accent)]'
                          }`}
                        />

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-lg font-bold text-[var(--fg)]">{item.degree}</h3>
                          <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                            {item.period}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
                          <span className="font-medium text-[var(--fg)]">{item.institution}</span>
                          <span>·</span>
                          <span>{item.location}</span>
                          {item.isSample && (
                            <span className="rounded-full border border-[var(--line)] bg-[var(--page)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                              Sample
                            </span>
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.summary}</p>

                        <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg)]">
                          {item.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 border-t border-[var(--line)] pt-4">
                          <p className="flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                            <BookOpen size={13} aria-hidden="true" />
                            <span>Key coursework</span>
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {item.coursework.map((course) => (
                              <li
                                key={course}
                                className="rounded-full border border-[var(--line)] bg-[var(--page)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
                              >
                                {course}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-[var(--line)] pt-12">
              <Reveal>
                <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
                  <Award size={19} aria-hidden="true" />
                  <h3 className="text-xl font-bold text-[var(--fg)]">Certifications &amp; Focus Tracks</h3>
                </div>
              </Reveal>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {certifications.map((cert, index) => (
                  <Reveal key={cert.id} delay={index * 80}>
                    <article className="card-editorial flex h-full flex-col justify-between rounded-3xl p-6 hover:-translate-y-0.5">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                          <span className="font-medium text-[var(--accent-text)]">{cert.year}</span>
                          {cert.isSample && (
                            <span className="rounded-full border border-[var(--line)] bg-[var(--page)] px-2.5 py-0.5 text-[11px]">
                              Sample
                            </span>
                          )}
                        </div>
                        <h4 className="mt-3 text-base font-bold text-[var(--fg)]">{cert.title}</h4>
                        <p className="mt-1 text-xs font-medium text-[var(--muted)]">{cert.issuer}</p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{cert.note}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Socials */}
        <section id="contact" className="scroll-mt-20 py-16 lg:py-24">
          <div className="container-site">
            <Reveal>
              <div className="card-editorial rounded-3xl p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div className="max-w-xl">
                    <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
                      Have a system to build or automate?
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                      Send a short message on WhatsApp with what you want to build, and I&apos;ll reply with how we can approach it.
                    </p>
                  </div>

                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)]"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                <div className="mt-10 grid gap-3 border-t border-[var(--line)] pt-8 sm:grid-cols-2 lg:grid-cols-5">
                  {socials.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--page)] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="grid size-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-soft-fg)] transition group-hover:bg-[var(--accent)] group-hover:text-white">
                          <ContactIcon kind={item.kind} size={17} />
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="text-[var(--muted)] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-4">
                        <span className="text-sm font-bold text-[var(--fg)] group-hover:text-[var(--accent-text)]">
                          {item.name}
                        </span>
                        <p className="mt-1 truncate font-mono text-xs text-[var(--fg)]">{item.handle}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">{item.note}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="container-site flex flex-col items-center justify-between gap-3 text-xs text-[var(--muted)] sm:flex-row">
          <span>© 2026 {profile.name}</span>
          <span>Built with Next.js &amp; TypeScript</span>
        </div>
      </footer>
    </>
  );
}
