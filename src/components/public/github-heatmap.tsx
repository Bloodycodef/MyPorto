'use client';

import { useMemo, useState } from 'react';
import type { GitHubContributionDay } from '@/lib/github';

const LEVEL_VARS: Record<number, string> = {
  0: 'var(--contrib-0)',
  1: 'var(--contrib-1)',
  2: 'var(--contrib-2)',
  3: 'var(--contrib-3)',
  4: 'var(--contrib-4)',
};

export function GitHubHeatmap({
  contributions,
  totalContributions,
}: {
  contributions: GitHubContributionDay[];
  totalContributions: number;
}) {
  const [selected, setSelected] = useState<GitHubContributionDay | null>(null);

  const weeks = useMemo(() => {
    const result: GitHubContributionDay[][] = [];
    for (let i = 0; i < contributions.length; i += 7) {
      result.push(contributions.slice(i, i + 7));
    }
    return result;
  }, [contributions]);

  if (contributions.length === 0) {
    return (
      <div className="card-editorial rounded-2xl p-6 text-sm text-[var(--muted)]">
        Contribution calendar is currently unavailable. Open GitHub directly to view full activity.
      </div>
    );
  }

  return (
    <div className="card-editorial rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span aria-live="polite">
          {selected ? (
            <>
              <strong className="font-mono text-[var(--fg)]">{selected.count}</strong>{' '}
              {selected.count === 1 ? 'contribution' : 'contributions'} on{' '}
              <span className="font-mono text-[var(--fg)]">{selected.date}</span>
            </>
          ) : (
            <>
              <strong className="font-mono text-[var(--fg)]">{totalContributions}</strong>{' '}
              contributions in the last year (select any day to inspect)
            </>
          )}
        </span>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="size-2.5 rounded-[3px]"
              style={{ backgroundColor: LEVEL_VARS[lvl] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div
          className="inline-grid grid-flow-col gap-[3px]"
          style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))' }}
          role="grid"
          aria-label="GitHub contribution heatmap"
        >
          {weeks.flatMap((week) =>
            week.map((day) => {
              const isSelected = selected?.date === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setSelected(day)}
                  onFocus={() => setSelected(day)}
                  onClick={() => setSelected(day)}
                  aria-label={`${day.count} contributions on ${day.date}`}
                  style={{ backgroundColor: LEVEL_VARS[day.level] }}
                  className={`size-[11px] rounded-[3px] transition duration-150 ${
                    isSelected ? 'scale-125 ring-1 ring-[var(--fg)]' : 'hover:scale-125'
                  }`}
                />
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
