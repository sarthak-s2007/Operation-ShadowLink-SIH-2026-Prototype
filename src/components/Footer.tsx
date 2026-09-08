'use client';

import Link from 'next/link';
import {
  ShieldAlert,
  Network,
  Users,
  Landmark,
  FileSearch,
  Scale,
  Lock,
  ExternalLink,
  ShieldCheck,
  Radio,
} from 'lucide-react';

const QUICK_LINKS = [
  { name: 'Graph Canvas', href: '/', icon: Network, desc: 'Interactive Cytoscape Network' },
  { name: 'Suspect Registry', href: '/records', icon: Users, desc: '48 Nodes & Case Dossiers' },
  { name: 'Financial Forensics', href: '/analytics', icon: Landmark, desc: 'Mule Ring Detection' },
  { name: 'FIR Ingestion & NLP', href: '/evidence', icon: FileSearch, desc: 'Section 63 BSA Parser' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300 py-8 px-4 sm:px-6 select-none relative z-10 w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Grid: Identity, Quick Links, and Compliance Modules */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Mandate */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-cyan-400">
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm tracking-wider text-slate-100 uppercase">
                    Operation ShadowLink
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-semibold">
                    SIH26189
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400 block">
                  SIH 2026 Problem Statement // NCRB Criminal Intelligence Grid
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed pr-4">
              AI-augmented cyber intelligence portal engineered for organized crime disruption, Brandes betweenness centrality kingpin isolation, cyclic mule account tracebacks, and automated courtroom evidentiary docket synthesis.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                SECURE ENCLAVE ACTIVE
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <ShieldCheck className="w-3 h-3 text-cyan-400" />
                BSA 2023 SEC 63
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <Lock className="w-3 h-3 text-amber-400" />
                SHA-256 HASH CHAIN
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-bold flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-cyan-400" />
              Intelligence Portals & Modules
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QUICK_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="p-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                        {link.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-500 block mt-0.5 group-hover:text-zinc-400 transition-colors">
                      {link.desc}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Statutory & Standards Compliance */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-bold flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              Statutory Authority
            </h4>
            <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800 space-y-2 text-xs text-zinc-400">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-200 block text-[11px]">Bharatiya Sakshya Adhiniyam</strong>
                  <span className="text-[10px] text-zinc-500 font-mono">BSA 2023 // Section 63 Electronic Records</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-200 block text-[11px]">National Crime Records Bureau</strong>
                  <span className="text-[10px] text-zinc-500 font-mono">Ministry of Home Affairs & I4C Interoperable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Disclaimer & Copyright */}
        <div className="border-t border-slate-800/80 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <p className="text-[11px] text-zinc-400 max-w-3xl leading-relaxed">
            <strong className="text-slate-300">Statutory Notice: </strong>
            Designed for National Crime Records Bureau (NCRB) &amp; I4C. Adheres to Bharatiya Sakshya Adhiniyam (BSA), 2023 Section 63 evidentiary standards. Simulated data for hackathon evaluation purposes only.
          </p>

          <span className="text-[10px] font-mono text-zinc-500 whitespace-nowrap">
            OPERATION SHADOWLINK // SIH26189 © 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
