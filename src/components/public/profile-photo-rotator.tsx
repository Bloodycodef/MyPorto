'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';

export type PortraitSlide = {
  src: string;
  alt: string;
  zoom?: boolean;
  tintClass: string;
};

export function ProfilePhotoRotator({
  slides,
  hasSecondPhoto,
}: {
  slides: PortraitSlide[];
  hasSecondPhoto: boolean;
}) {
  const [frontIndex, setFrontIndex] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerSwap = (target?: number) => {
    if (swapping || slides.length < 2) return;
    const next = target !== undefined ? target : (frontIndex + 1) % slides.length;
    if (next === frontIndex) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setFrontIndex(next);
      return;
    }

    setSwapping(true);
    timerRef.current = window.setTimeout(() => {
      setFrontIndex(next);
      setSwapping(false);
    }, 260);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const id = window.setInterval(() => {
      setSwapping(true);
      timerRef.current = window.setTimeout(() => {
        setFrontIndex((prev) => (prev + 1) % slides.length);
        setSwapping(false);
      }, 260);
    }, 2400);

    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col items-center">
      <button
        type="button"
        onClick={() => triggerSwap()}
        aria-label="Switch stacked profile photos"
        className="relative aspect-square w-full max-w-[320px] cursor-pointer text-left focus-visible:rounded-full sm:max-w-[340px]"
      >
        {slides.map((slide, i) => {
          const isFront = i === frontIndex;

          // Front photo swings out left during swap; back photo peeks out right/bottom and swings into front
          let transformClass = '';
          let zClass = '';

          if (isFront) {
            zClass = swapping ? 'z-20' : 'z-20';
            transformClass = swapping
              ? '-translate-x-10 -translate-y-2 -rotate-6 scale-[0.94] opacity-90'
              : 'translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100';
          } else {
            zClass = swapping ? 'z-30' : 'z-10';
            transformClass = swapping
              ? 'translate-x-8 translate-y-1 rotate-3 scale-[0.98] opacity-100'
              : 'translate-x-5 translate-y-3 rotate-6 scale-[0.93] opacity-85';
          }

          return (
            <div
              key={`${slide.src}-${i}`}
              aria-hidden={!isFront}
              className={`absolute inset-0 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--surface)] p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] ${zClass} ${transformClass}`}
            >
              <div className={`relative h-full w-full overflow-hidden rounded-full ${slide.tintClass}`}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={900}
                  height={900}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 340px, 85vw"
                  className={`h-full w-full object-cover object-top ${
                    slide.zoom ? 'scale-[1.08]' : 'scale-100'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </button>

      {/* Clean controls below the stacked circles */}
      <div className="mt-7 flex items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setPaused(true);
                triggerSwap(i);
              }}
              aria-label={`Bring portrait ${i + 1} to front`}
              aria-pressed={i === frontIndex}
              className={`h-2 rounded-full transition-all ${
                i === frontIndex
                  ? 'w-5 bg-[var(--accent)]'
                  : 'w-2 bg-[var(--muted)]/40 hover:bg-[var(--fg)]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play photo stack switch' : 'Pause photo stack switch'}
          aria-pressed={paused}
          className="grid size-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
        >
          {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
        </button>
      </div>

      {!hasSecondPhoto && (
        <p className="mt-2 text-center font-mono text-[11px] text-[var(--muted)]">
          Add <span className="text-[var(--accent-text)]">public/images/profile-2.png</span> for your 2nd stacked photo
        </p>
      )}
    </div>
  );
}
