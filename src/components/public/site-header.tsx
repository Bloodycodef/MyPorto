'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#080b11]/75 backdrop-blur-xl">
    <div className="container-site flex h-[76px] items-center justify-between">
      <Link href="/" className="font-mono text-sm tracking-wide text-white"><span className="text-accent-400">WS</span><span className="text-white/25"> / </span>PORTFOLIO</Link>
      <nav className="hidden items-center gap-8 text-xs text-white/55 md:flex"><Link className="transition hover:text-accent-300" href="/#work">Work</Link><Link className="transition hover:text-accent-300" href="/#about">About</Link><Link className="transition hover:text-accent-300" href="/#contact">Contact</Link></nav>
      <a href="mailto:hello@wahyusaputra.dev" className="hidden rounded-full border border-accent-400/50 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-accent-300 transition hover:bg-accent-400 hover:text-ink-950 md:block">Let's talk <span className="ml-2">↗</span></a>
      <button onClick={() => setOpen(!open)} className="text-white md:hidden" aria-label="Toggle navigation">{open ? <X size={21} /> : <Menu size={21} />}</button>
    </div>
    {open && <nav className="container-site flex flex-col gap-5 border-t border-white/5 py-6 text-sm text-white/65 md:hidden"><Link onClick={() => setOpen(false)} href="/#work">Work</Link><Link onClick={() => setOpen(false)} href="/#about">About</Link><Link onClick={() => setOpen(false)} href="/#contact">Contact</Link></nav>}
  </header>;
}
