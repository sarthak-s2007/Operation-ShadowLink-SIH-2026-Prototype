'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Network,
  Users,
  Landmark,
  FileSearch,
  ShieldAlert,
  Radio,
  Crosshair,
  Building2,
  ChevronDown,
  UserCheck,
} from 'lucide-react';
import { usePersona, PersonaType } from '@/context/PersonaContext';

const NAV_LINKS = [
  {
    name: 'Graph Canvas',
    href: '/',
    icon: Network,
    badge: 'INTERACTIVE',
  },
  {
    name: 'Suspect Registry',
    href: '/records',
    icon: Users,
    badge: '48 NODES',
  },
  {
    name: 'Financial Forensics',
    href: '/analytics',
    icon: Landmark,
    badge: 'MULE RING',
  },
  {
    name: 'FIR Ingestion & NLP',
    href: '/evidence',
    icon: FileSearch,
    badge: 'AI PARSER',
  },
];

const PERSONA_OPTIONS: {
  id: PersonaType;
  label: string;
  badge: string;
  icon: any;
  color: string;
}[] = [
  {
    id: 'analyst',
    label: 'Cyber Analyst (Graph Engine)',
    badge: 'CANVAS',
    icon: Network,
    color: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
  },
  {
    id: 'field',
    label: 'Field Officer (Action View)',
    badge: 'TACTICAL',
    icon: Crosshair,
    color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
  },
  {
    id: 'executive',
    label: 'Executive / NCRB Brass (Strategic View)',
    badge: 'BRIEFING',
    icon: Building2,
    color: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { persona, setPersona } = usePersona();

  const handlePersonaChange = (newPersona: PersonaType) => {
    setPersona(newPersona);
    if (pathname !== '/') {
      router.push('/');
    }
  };

  const activePersonaObj = PERSONA_OPTIONS.find((p) => p.id === persona) || PERSONA_OPTIONS[0];
  const PersonaIcon = activePersonaObj.icon;

  const handleGoToHero = (e: React.MouseEvent) => {
    if (pathname === '/') {
      const el = document.getElementById('main-landing-container');
      if (el) {
        e.preventDefault();
        el.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="bg-zinc-950 border-b border-zinc-800 text-slate-200 select-none z-50 flex-shrink-0">
      <div className="flex items-center justify-between px-3 py-2">
        {/* Brand & Operation Identifier */}
        <div className="flex items-center gap-3">
          <Link href="/" onClick={handleGoToHero} className="flex items-center gap-2.5 group" title="Return to Hero & Mission Overview">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/50 text-cyan-400 group-hover:border-cyan-400 transition-all">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs tracking-wider text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">
                  Operation ShadowLink
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  SIH26189
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 block">
                NCRB Criminal Intelligence Grid
              </span>
            </div>
          </Link>
        </div>

        {/* Global Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                    : 'text-zinc-400 hover:text-slate-200 hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-zinc-500'}`} />
                <span>{link.name}</span>
                {link.badge && (
                  <span
                    className={`text-[8px] font-mono px-1 py-0.2 rounded ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-zinc-800/80 text-zinc-500'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-cyan-400 rounded-full shadow-sm shadow-cyan-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Role-Based Persona Selector & Telemetry */}
        <div className="flex items-center gap-3">
          {/* Persona / View Mode Selector */}
          <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase px-1.5 hidden sm:inline">
              View Mode:
            </span>
            <div className="relative">
              <select
                value={persona}
                onChange={(e) => handlePersonaChange(e.target.value as PersonaType)}
                className={`text-xs font-bold py-1 pl-7 pr-7 rounded-md border appearance-none cursor-pointer focus:outline-none transition-all ${activePersonaObj.color}`}
              >
                {PERSONA_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-zinc-950 text-slate-200">
                    {opt.label}
                  </option>
                ))}
              </select>
              <PersonaIcon className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
            </div>
          </div>

          {/* Telemetry Indicator */}
          <div className="hidden xl:flex items-center gap-2 px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>LIVE INTEL</span>
          </div>
        </div>
      </div>
    </header>
  );
}
