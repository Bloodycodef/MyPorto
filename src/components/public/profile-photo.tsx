import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { Cpu, Share2, Terminal } from 'lucide-react';
import { profile } from '@/lib/data';

const PHOTO_SRC = '/images/profile.png';
const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', PHOTO_SRC));

export function ProfilePhoto({ name }: { name: string }) {
  if (!hasPhoto) {
    return (
      <div role="img" aria-label="Photo placeholder" className="grid aspect-[3/4] w-full place-items-center rounded-2xl border border-white/15 bg-ink-800 text-center text-sm text-white/75">
        <span>[PHOTO]<br />Add public/images/profile.png</span>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[400px] px-0 sm:px-6">
      <div
        className="pointer-events-none absolute -inset-6 rounded-full bg-accent-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative rounded-2xl border border-white/15 bg-[#0d1520]/80 p-3 shadow-card backdrop-blur-md">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#0e1c2b] via-[#123c42] to-[#38d6a7]/80">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
            viewBox="0 0 360 480"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#7de2c3" strokeWidth="1" strokeOpacity="0.45">
              <line x1="36" y1="240" x2="96" y2="210" />
              <line x1="96" y1="210" x2="64" y2="295" />
              <line x1="36" y1="240" x2="64" y2="295" />
              <line x1="270" y1="185" x2="325" y2="230" />
              <line x1="325" y1="230" x2="290" y2="300" />
              <line x1="270" y1="185" x2="290" y2="300" />
            </g>
            <g fill="#7de2c3">
              <circle cx="36" cy="240" r="3" />
              <circle cx="96" cy="210" r="3" />
              <circle cx="64" cy="295" r="2.5" />
              <circle cx="270" cy="185" r="3" />
              <circle cx="325" cy="230" r="3" />
              <circle cx="290" cy="300" r="2.5" />
            </g>
          </svg>

          <Image
            src={PHOTO_SRC}
            alt={`Portrait of ${name}`}
            width={900}
            height={1200}
            priority
            sizes="(min-width: 1024px) 380px, 90vw"
            className="relative z-10 h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Floating decorative widgets matching reference (R-37 override) */}
      <div
        className="pointer-events-none absolute -left-4 top-14 z-20 hidden w-[196px] rounded-xl border border-white/15 bg-[#0c1420]/90 p-3 shadow-card backdrop-blur-md sm:block"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 text-[11px] font-medium text-accent-300">
          <Cpu size={13} />
          <span>AI Automation Active</span>
        </div>
        <pre className="mt-2 overflow-hidden rounded-lg bg-[#070b11]/90 p-2 font-mono text-[10px] leading-4 text-white/80">
{`async function run() {
  return agent.sync();
}`}
        </pre>
      </div>

      <div
        className="pointer-events-none absolute -right-3 -top-4 z-20 hidden rounded-xl border border-white/15 bg-[#0c1420]/90 px-4 py-3 shadow-card backdrop-blur-md sm:block"
        aria-hidden="true"
      >
        <p className="text-[11px] text-white/70">Current Role</p>
        <p className="mt-0.5 text-lg font-extrabold tracking-tight text-accent-300">{profile.currentCompany}</p>
      </div>

      <div
        className="pointer-events-none absolute -right-4 top-[42%] z-20 hidden items-center gap-2 rounded-lg border border-white/15 bg-[#0c1420]/90 px-3 py-2 text-xs font-medium text-white/90 shadow-card backdrop-blur-md sm:inline-flex"
        aria-hidden="true"
      >
        <Share2 size={13} className="text-accent-300" />
        <span>API Integration</span>
      </div>

      <div
        className="pointer-events-none absolute -left-3 bottom-12 z-20 hidden items-center gap-2 rounded-lg border border-white/15 bg-[#0c1420]/90 px-3 py-2 text-xs font-medium text-white/90 shadow-card backdrop-blur-md sm:inline-flex"
        aria-hidden="true"
      >
        <Terminal size={13} className="text-accent-300" />
        <span>Fullstack Systems</span>
      </div>
    </div>
  );
}
