'use client';

import { useEffect, useState } from 'react';

export function TypingHeadline({ text }: { text: string }) {
  const [count, setCount] = useState(text.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setCount(text.length);
      setTyping(false);
      return;
    }

    setCount(0);
    setTyping(true);

    let current = 0;
    const id = window.setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= text.length) {
        window.clearInterval(id);
        window.setTimeout(() => setTyping(false), 1800);
      }
    }, 42);

    return () => window.clearInterval(id);
  }, [text]);

  return (
    <h1 className="relative mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--fg)] sm:text-5xl lg:text-[64px]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, count)}
        <span
          className={`ml-1 inline-block h-[0.86em] w-[3px] translate-y-[0.06em] rounded-sm bg-[var(--accent)] align-baseline transition-opacity duration-300 ${
            typing ? 'animate-caret-blink opacity-100' : 'opacity-0'
          }`}
        />
      </span>
    </h1>
  );
}
