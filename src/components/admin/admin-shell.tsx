'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, BriefcaseBusiness, FileText, LogOut, Mail, Settings, Sparkles, UserRound } from 'lucide-react';

const items = [
  { href: '/admin', label: 'Overview', icon: BarChart3 },
  { href: '/admin/projects', label: 'Projects', icon: BriefcaseBusiness },
  { href: '/admin/profile', label: 'Profile', icon: UserRound },
  { href: '/admin/skills', label: 'Skills', icon: Sparkles },
  { href: '/admin/experience', label: 'Experience', icon: FileText },
  { href: '/admin/testimonials', label: 'Testimonials', icon: FileText },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
];
export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div className="min-h-screen bg-[#0a0e15] text-white"><aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/7 bg-[#0b1018] lg:block"><div className="flex h-20 items-center border-b border-white/7 px-7"><Link href="/" className="font-mono text-xs tracking-wide"><span className="text-accent-400">WS</span><span className="text-white/25"> / </span>CMS</Link></div><nav className="space-y-1 px-4 py-8">{items.map(({ href, label, icon: Icon }) => { const active = href === '/admin' ? pathname === href : pathname.startsWith(href); return <Link key={href} href={href} className={`flex items-center gap-3 rounded px-3 py-3 text-sm transition ${active ? 'bg-accent-400/10 text-accent-300' : 'text-white/45 hover:bg-white/5 hover:text-white'}`}><Icon size={16} />{label}</Link> })}</nav><div className="absolute bottom-7 left-7 right-7 border-t border-white/7 pt-5"><Link href="/" className="flex items-center gap-3 text-xs text-white/40 hover:text-white"><LogOut size={15} />View portfolio</Link></div></aside><div className="lg:pl-64"><header className="flex h-20 items-center justify-between border-b border-white/7 px-5 md:px-10"><div><p className="font-mono text-[10px] uppercase tracking-[.25em] text-white/30">Portfolio CMS</p><p className="mt-1 text-sm text-white/70">Manage your content</p></div><Link href="/admin/setup" className="rounded border border-white/10 p-2 text-white/45 transition hover:border-accent-400/50 hover:text-accent-300"><Settings size={17} /></Link></header><main className="p-5 md:p-10">{children}</main></div></div>;
}
