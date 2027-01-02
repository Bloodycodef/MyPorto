'use client';

import Link from 'next/link';
import { Github, Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '@/lib/data';
import { ScrollProgress } from '@/components/public/scroll-progress';
import { ThemeToggle } from '@/components/public/theme-toggle';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--line)] bg-[var(--page)]/90 backdrop-blur-md">
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-[var(--fg)] transition hover:text-[var(--accent-text)]"
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium text-[var(--muted)] md:flex">
          <Link className="transition hover:text-[var(--fg)]" href="/#work">Work</Link>
          <Link className="transition hover:text-[var(--fg)]" href="/#github">GitHub</Link>
          <Link className="transition hover:text-[var(--fg)]" href="/#activity">Activity</Link>
          <Link className="transition hover:text-[var(--fg)]" href="/#experience">Experience</Link>
          <Link className="transition hover:text-[var(--fg)]" href="/#education">Education</Link>
          <Link className="transition hover:text-[var(--fg)]" href="/#contact">Contact</Link>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] transition hover:border-[var(--line-hover)] hover:text-[var(--accent-text)]"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] transition hover:border-[var(--line-hover)]"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="container-site flex flex-col gap-1 border-t border-[var(--line)] py-4 text-sm font-medium text-[var(--fg)] md:hidden"
        >
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#work">Work</Link>
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#github">GitHub</Link>
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#activity">Activity</Link>
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#experience">Experience</Link>
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#education">Education</Link>
          <Link onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 transition hover:bg-[var(--surface)]" href="/#contact">Contact</Link>
          <div className="mt-2 flex gap-2">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)]"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
      <ScrollProgress />
    </header>
  );
}
