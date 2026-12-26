'use client';
import Link from 'next/link';
import { ArrowUpRight, Globe, Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '@/lib/data';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#070b11]/80 backdrop-blur-xl">
      <div className="container-site flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-3 font-mono text-sm tracking-wide text-white">
          <span className="grid size-8 place-items-center rounded-md border border-accent-400/35 bg-accent-400/10 text-accent-300" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6l4.5 12L12 9l4.5 9L21 6" />
            </svg>
          </span>
          <span>
            <span className="font-semibold text-accent-400">WS</span>
            <span className="text-white/50"> / </span>
            <span className="font-semibold text-white">PORTFOLIO</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-white/75 md:flex">
          <Link className="transition hover:text-accent-300" href="/#work">Work</Link>
          <Link className="transition hover:text-accent-300" href="/#about">About</Link>
          <Link className="transition hover:text-accent-300" href="/#experience">Experience</Link>
          <Link className="transition hover:text-accent-300" href="/#contact">Contact</Link>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent-400 px-5 py-2 text-sm font-semibold text-ink-950 shadow-[0_0_24px_-4px_rgba(56,214,167,0.55)] transition hover:bg-accent-300"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp Me</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <span className="hidden items-center gap-1.5 text-xs text-white/70 lg:inline-flex">
            <Globe size={14} className="text-white/55" aria-hidden="true" />
            {profile.timezone}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-lg border border-white/10 text-white transition hover:border-white/25 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="container-site flex flex-col gap-1 border-t border-white/10 py-4 text-sm text-white/85 md:hidden">
          <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 transition hover:bg-white/5" href="/#work">Work</Link>
          <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 transition hover:bg-white/5" href="/#about">About</Link>
          <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 transition hover:bg-white/5" href="/#experience">Experience</Link>
          <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 transition hover:bg-white/5" href="/#contact">Contact</Link>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent-400 px-5 py-2.5 text-sm font-semibold text-ink-950"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp Me</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
