'use client';
import { useState } from 'react';

type Shot = { src: string; caption: string };

export function ProjectGallery({ title, shots }: { title: string; shots: Shot[] }) {
  const [active, setActive] = useState(0);
  const current = shots[active];
  const go = (step: number) => setActive((active + step + shots.length) % shots.length);

  return (
    <div className="mt-16">
      <div className="overflow-hidden rounded border border-white/10 bg-ink-800">
        <div className="aspect-[16/10] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.src} alt={`${title}: ${current.caption}`} width={1440} height={900} className="h-full w-full object-cover object-top" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-sm text-white/70" aria-live="polite">{active + 1} / {shots.length}: {current.caption}</p>
        {shots.length > 1 && (
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} className="cursor-pointer rounded border border-white/20 px-4 py-2.5 text-sm text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300">Previous</button>
            <button type="button" onClick={() => go(1)} className="cursor-pointer rounded border border-white/20 px-4 py-2.5 text-sm text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300">Next</button>
          </div>
        )}
      </div>
      {shots.length > 1 && (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {shots.map((shot, index) => (
            <li key={shot.src}>
              <button type="button" onClick={() => setActive(index)} aria-label={`Show ${shot.caption}`} aria-current={index === active} className={`block w-full cursor-pointer overflow-hidden rounded border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300 ${index === active ? 'border-accent-400' : 'border-white/10 opacity-70 hover:opacity-100'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt="" width={288} height={180} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
