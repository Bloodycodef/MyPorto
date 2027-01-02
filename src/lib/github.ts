export type GitHubContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GitHubRepo = {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
};

export type GitHubEvent = {
  id: string;
  type: string;
  repo: string;
  repoUrl: string;
  date: string;
  summary: string;
};

export type GitHubActivityData = {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributions: number;
  contributions: GitHubContributionDay[];
  repos: GitHubRepo[];
  events: GitHubEvent[];
  status: 'ok' | 'partial' | 'error';
};

const HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'myPorto-NextJS',
};

function formatEventSummary(type: string, repo: string): string {
  switch (type) {
    case 'PushEvent':
      return `Pushed commits to ${repo}`;
    case 'CreateEvent':
      return `Created branch or repository ${repo}`;
    case 'PublicEvent':
      return `Published ${repo}`;
    case 'PullRequestEvent':
      return `Updated a pull request in ${repo}`;
    case 'IssuesEvent':
      return `Updated an issue in ${repo}`;
    case 'WatchEvent':
      return `Starred ${repo}`;
    default:
      return `${type.replace(/Event$/, '')} in ${repo}`;
  }
}

export async function getGitHubActivity(username: string): Promise<GitHubActivityData> {
  const fallback: GitHubActivityData = {
    username,
    profileUrl: `https://github.com/${username}`,
    publicRepos: 0,
    followers: 0,
    totalContributions: 0,
    contributions: [],
    repos: [],
    events: [],
    status: 'error',
  };

  try {
    const [userRes, reposRes, eventsRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`, {
        headers: HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`, {
        headers: HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=8`, {
        headers: HEADERS,
        next: { revalidate: 1800 },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
        next: { revalidate: 3600 },
      }),
    ]);

    let okCount = 0;

    if (userRes.status === 'fulfilled' && userRes.value.ok) {
      const u = await userRes.value.json();
      fallback.publicRepos = Number(u.public_repos ?? 0);
      fallback.followers = Number(u.followers ?? 0);
      okCount++;
    }

    if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
      const list = await reposRes.value.json();
      if (Array.isArray(list)) {
        fallback.repos = list.slice(0, 6).map((r) => ({
          name: String(r.name),
          htmlUrl: String(r.html_url),
          description: r.description ? String(r.description) : null,
          language: r.language ? String(r.language) : null,
          stars: Number(r.stargazers_count ?? 0),
          updatedAt: String(r.pushed_at ?? r.updated_at ?? '').slice(0, 10),
        }));
        okCount++;
      }
    }

    if (eventsRes.status === 'fulfilled' && eventsRes.value.ok) {
      const list = await eventsRes.value.json();
      if (Array.isArray(list)) {
        fallback.events = list.slice(0, 6).map((e) => {
          const repoName = String(e.repo?.name ?? username);
          const type = String(e.type ?? 'Activity');
          return {
            id: String(e.id),
            type,
            repo: repoName.replace(`${username}/`, ''),
            repoUrl: `https://github.com/${repoName}`,
            date: String(e.created_at ?? '').slice(0, 10),
            summary: formatEventSummary(type, repoName.replace(`${username}/`, '')),
          };
        });
        okCount++;
      }
    }

    if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
      const c = await contribRes.value.json();
      if (Array.isArray(c.contributions)) {
        fallback.contributions = c.contributions.map((d: { date: string; count: number; level: number }) => ({
          date: String(d.date),
          count: Number(d.count ?? 0),
          level: Math.min(4, Math.max(0, Number(d.level ?? 0))) as 0 | 1 | 2 | 3 | 4,
        }));
        fallback.totalContributions = Number(
          c.total?.lastYear ??
            fallback.contributions.reduce((acc, day) => acc + day.count, 0),
        );
        okCount++;
      }
    }

    fallback.status = okCount === 4 ? 'ok' : okCount > 0 ? 'partial' : 'error';
    return fallback;
  } catch {
    return fallback;
  }
}
