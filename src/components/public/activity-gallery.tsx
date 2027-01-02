'use client';

import { useEffect, useState } from 'react';
import { Calendar, X } from 'lucide-react';

export type ActivityItem = {
  id: string;
  title: string;
  category: 'Development' | 'Automation' | 'Deployment' | 'Daily';
  date: string;
  caption: string;
  image: string;
  isSample?: boolean;
};

const CATEGORIES = ['All', 'Development', 'Automation', 'Deployment', 'Daily'] as const;

export function ActivityGallery({ initialItems }: { initialItems: ActivityItem[] }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightbox, setLightbox] = useState<ActivityItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const filtered =
    filter === 'All' ? initialItems : initialItems.filter((item) => item.category === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div role="tablist" aria-label="Filter activities" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-hover)] hover:text-[var(--fg)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[var(--muted)]">
          {filtered.length} {filtered.length === 1 ? 'snapshot' : 'snapshots'}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="card-editorial mt-10 rounded-3xl p-10 text-center text-sm text-[var(--muted)]">
          No activity snapshots in this category yet.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="card-editorial group flex flex-col overflow-hidden rounded-3xl hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`View full image: ${item.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--page)] text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                />
                {item.isSample && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm">
                    Sample
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                    <span className="font-medium text-[var(--accent-text)]">{item.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[var(--fg)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-in w-full max-w-4xl overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-[var(--fg)]">{lightbox.title}</p>
                <p className="font-mono text-xs text-[var(--muted)]">
                  {lightbox.category} · {lightbox.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close image preview"
                className="grid size-10 place-items-center rounded-full border border-[var(--line)] text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lightbox.image} alt={lightbox.title} className="max-h-[70vh] w-full object-contain" />
            </div>
            <p className="px-5 py-4 text-sm text-[var(--muted)]">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
