'use client';
import { useEffect, useRef, useState } from 'react';

const BASE_WIDTH = 1440;
const BASE_HEIGHT = 1014;

export function LivePreview({ url, title }: { url: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / BASE_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-white" aria-hidden="true">
      {scale > 0 && (
        <iframe src={url} title={`Preview of ${title}`} tabIndex={-1} loading="lazy" sandbox="allow-scripts allow-same-origin" width={BASE_WIDTH} height={BASE_HEIGHT} style={{ width: BASE_WIDTH, height: BASE_HEIGHT, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="pointer-events-none max-w-none border-0" />
      )}
    </div>
  );
}
