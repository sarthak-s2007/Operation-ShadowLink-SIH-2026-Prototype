'use client';

import { useState, useEffect } from 'react';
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
  Menu,
  X,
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
    badge: 'LEADS',
    icon: Crosshair,
    color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
  },
  {
    id: 'executive',
    label: 'Executive (NCRB Brass)',
    badge: 'BRIEFING',
    icon: Building2,
    color: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { persona, setPersona, setIsLiveIntelOpen } = usePersona();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile drawer upon route transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const activePersonaObj = PERSONA_OPTIONS.find((p) => p.id === persona) || PERSONA_OPTIONS[0];
  const PersonaIcon = activePersonaObj.icon;

  const handlePersonaChange = (newPersona: PersonaType) => {
    setPersona(newPersona);
    setIsMobileMenuOpen(false);
    if (pathname !== '/') {
      router.push('/');
    }
  };

  const handleGoToHero = (e: React.MouseEvent) => {
    if (pathname === '/') {
      const el = document.getElementById('main-landing-container');
      if (el) {
        e.preventDefault();
        el.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/90 border-b border-slate-800 text-slate-200 select-none flex-shrink-0">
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

        {/* Global Navigation Tabs (Desktop md+) */}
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

        {/* Right Section: Role-Based Persona Selector & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Persona / View Mode Selector (Desktop md+) */}
          <div className="hidden md:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase px-1.5 hidden lg:inline">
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

          {/* Interactive LIVE INTEL Threat Stream Button */}
          <button
            onClick={() => setIsLiveIntelOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 hover:border-emerald-400 text-[11px] font-mono font-bold text-emerald-300 transition-all shadow-sm shadow-emerald-500/10 active:scale-95 cursor-pointer group"
            title="Open Live Threat Stream & I4C Alerts Drawer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="hidden sm:inline">LIVE INTEL</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 group-hover:bg-emerald-400 group-hover:text-black transition-colors font-bold">
              7
            </span>
          </button>

          {/* Mobile Hamburger Toggle Button (< md, min 44px touch target) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/40 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-cyan-400" />
            ) : (
              <Menu className="w-5 h-5 text-zinc-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer / Slide-down Menu (< md) */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-xl px-4 py-4 space-y-4 shadow-2xl animate-in slide-in-from-top duration-200">
          {/* Navigation Links */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block px-1">
              Command Grid Modules
            </span>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900 border border-zinc-800/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                    <span>{link.name}</span>
                  </div>
                  {link.badge && (
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Persona View Mode Switcher */}
          <div className="space-y-2 pt-2 border-t border-zinc-800/80">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block px-1">
              Operational Persona Mode
            </span>
            <div className="grid grid-cols-1 gap-2">
              {PERSONA_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isCurrent = persona === opt.id;

                return (
                  <button
                    key={opt.id}
                    onClick={() => handlePersonaChange(opt.id)}
                    className={`flex items-center justify-between min-h-[44px] px-3.5 py-2 rounded-lg border text-left text-xs font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? opt.color + ' shadow-md shadow-cyan-500/10'
                        : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-slate-200 hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span>{opt.label}</span>
                    </div>
                    {isCurrent && (
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-cyan-400/20 text-cyan-300">
                        ACTIVE
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Live Threat Stream Trigger */}
          <div className="pt-2 border-t border-zinc-800/80">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsLiveIntelOpen(true);
              }}
              className="flex items-center justify-between w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold transition-all hover:bg-emerald-900/40 cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>LIVE THREAT STREAM (I4C FEED)</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                7 ALERTS
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
