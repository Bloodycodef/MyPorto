import { ArrowUpRight, GitCommitHorizontal, Github, Star } from 'lucide-react';
import type { GitHubActivityData } from '@/lib/github';
import { GitHubHeatmap } from '@/components/public/github-heatmap';
import { AnimatedCounter } from '@/components/public/animated-counter';

export function GitHubActivity({ data }: { data: GitHubActivityData }) {
  return (
    <section id="github" className="scroll-mt-20 border-b border-[var(--line)] py-16 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[42px] sm:leading-[1.1]">
              GitHub Activity
            </h2>
            <p className="mt-3 max-w-xl text-base text-[var(--muted)] sm:text-lg">
              Live public commits, contribution history, and repositories from{' '}
              <span className="font-mono font-medium text-[var(--fg)]">@{data.username}</span>.
            </p>
          </div>

          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)] sm:self-auto"
          >
            <Github size={16} aria-hidden="true" />
            <span>View GitHub profile</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {data.status === 'error' ? (
          <div className="card-editorial mt-10 rounded-3xl p-6 text-sm text-[var(--muted)]">
            Unable to load live GitHub data right now (API rate limit or network error).{' '}
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent-text)] underline underline-offset-4"
            >
              Open github.com/{data.username}
            </a>{' '}
            to view repositories and commits directly.
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="card-editorial rounded-2xl p-5">
                <p className="text-xs font-medium text-[var(--muted)]">Contributions (last year)</p>
                <p className="mt-2 font-mono text-3xl font-bold text-[var(--accent-text)]">
                  <AnimatedCounter value={data.totalContributions} />
                </p>
              </div>
              <div className="card-editorial rounded-2xl p-5">
                <p className="text-xs font-medium text-[var(--muted)]">Public repositories</p>
                <p className="mt-2 font-mono text-3xl font-bold text-[var(--fg)]">
                  <AnimatedCounter value={data.publicRepos} />
                </p>
              </div>
              <div className="card-editorial rounded-2xl p-5">
                <p className="text-xs font-medium text-[var(--muted)]">GitHub followers</p>
                <p className="mt-2 font-mono text-3xl font-bold text-[var(--fg)]">
                  <AnimatedCounter value={data.followers} />
                </p>
              </div>
            </div>

            <GitHubHeatmap
              contributions={data.contributions}
              totalContributions={data.totalContributions}
            />

            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="card-editorial rounded-3xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-[var(--fg)]">Recent repositories</h3>
                {data.repos.length === 0 ? (
                  <p className="mt-4 text-sm text-[var(--muted)]">No public repositories returned.</p>
                ) : (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {data.repos.map((repo) => (
                      <a
                        key={repo.name}
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--page)] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-mono text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent-text)]">
                              {repo.name}
                            </span>
                            <ArrowUpRight
                              size={14}
                              className="shrink-0 text-[var(--muted)] group-hover:text-[var(--accent-text)]"
                              aria-hidden="true"
                            />
                          </div>
                          {repo.description && (
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                              {repo.description}
                            </p>
                          )}
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-[var(--muted)]">
                          <span>{repo.language ?? 'Code'}</span>
                          <span className="inline-flex items-center gap-3 font-mono">
                            {repo.stars > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <Star size={12} aria-hidden="true" />
                                {repo.stars}
                              </span>
                            )}
                            <span>{repo.updatedAt}</span>
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="card-editorial rounded-3xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-[var(--fg)]">Latest public activity</h3>
                {data.events.length === 0 ? (
                  <p className="mt-4 text-sm text-[var(--muted)]">No recent public events found.</p>
                ) : (
                  <ul className="mt-4 divide-y divide-[var(--line)]">
                    {data.events.map((event) => (
                      <li key={event.id} className="py-3 first:pt-0 last:pb-0">
                        <a
                          href={event.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-3"
                        >
                          <GitCommitHorizontal
                            size={16}
                            className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent-text)]">
                              {event.summary}
                            </p>
                            <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">{event.date}</p>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
