'use client';

import React from 'react';
import Link from 'next/link';
import {
  Network,
  FileSearch,
  Scale,
  Users,
  ArrowDown,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  Activity,
  Binary,
  Lock,
} from 'lucide-react';

interface HeroSectionProps {
  onExploreGraph?: () => void;
}

export default function HeroSection({ onExploreGraph }: HeroSectionProps) {
  return (
    <section className="relative w-full min-h-[640px] sm:min-h-[720px] overflow-hidden overflow-x-hidden border-b border-zinc-800 bg-zinc-950 text-slate-100 select-none flex flex-col justify-center">
      {/* ── Background Video with Dark Overlay ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-60 scale-105 filter contrast-125 saturate-150"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Overlay Tints: Cyber Grid + Slate/Zinc Gradients */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(6, 182, 212, 0.35) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80" />
      </div>

      {/* ── Main Hero Content ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6">
          {/* SIH 2026 Problem Statement Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/50 bg-cyan-950/80 px-3.5 sm:px-4 py-1.5 backdrop-blur-md shadow-lg shadow-cyan-500/20">
            <ShieldAlert className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-400 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
              SIH 2026 Problem Statement: SIH26189
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 hidden sm:inline" />
            <span className="text-[11px] font-mono text-zinc-300 uppercase hidden sm:inline">
              NCRB Intelligence Workbench
            </span>
          </div>

          {/* Headline (Responsive: text-2xl sm:text-4xl md:text-6xl) */}
          <div className="space-y-1 sm:space-y-2 max-w-4xl">
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase leading-tight font-sans">
              <span className="block text-slate-100 drop-shadow-lg">Operation</span>
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent drop-shadow-sm">
                ShadowLink
              </span>
            </h1>
            <p className="text-xs sm:text-base lg:text-lg font-mono text-cyan-400 font-medium tracking-wide drop-shadow">
              AI-Powered Criminal Network Analysis &amp; Forensic Graph Engine
            </p>
          </div>

          {/* Mission Description */}
          <p className="max-w-3xl text-xs sm:text-sm lg:text-base text-zinc-200 leading-relaxed text-balance drop-shadow px-2 sm:px-0">
            Engineered for the <strong>National Crime Records Bureau (NCRB)</strong> to neutralize organized
            crime syndicates. Deploys <strong>Betweenness Centrality (Brandes Algorithm)</strong> to isolate insulated
            kingpins, automated <strong>DFS Cycle Detection</strong> to expose circular Hawala mule loops, and
            strict <strong>Section 63 Bharatiya Sakshya Adhiniyam (BSA 2023)</strong> cryptographic compliance for
            tamper-evident electronic courtroom evidence.
          </p>

          {/* Call-to-Action Buttons (Stack nicely on mobile) */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2 w-full max-w-sm sm:max-w-none">
            <button
              onClick={onExploreGraph}
              className="group flex items-center justify-center gap-2.5 rounded-lg bg-cyan-400 px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-black hover:bg-cyan-300 transition-all shadow-xl shadow-cyan-500/30 active:scale-95 cursor-pointer w-full sm:w-auto"
            >
              <Network className="h-4 w-4 text-black group-hover:rotate-12 transition-transform" />
              <span>Launch Interactive Canvas</span>
              <ArrowDown className="h-4 w-4 text-black group-hover:translate-y-0.5 transition-transform" />
            </button>

            <Link
              href="/evidence"
              className="flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/90 px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:border-cyan-500/40 hover:bg-zinc-800 transition-all shadow-md w-full sm:w-auto"
            >
              <FileSearch className="h-4 w-4 text-cyan-400" />
              <span>FIR Ingestion &amp; NLP</span>
              <ChevronRight className="h-4 w-4 text-zinc-500" />
            </Link>

            <Link
              href="/records"
              className="flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-xs sm:text-sm font-semibold text-zinc-400 hover:text-slate-200 hover:border-zinc-700 transition-all w-full sm:w-auto"
            >
              <Users className="h-4 w-4 text-amber-400" />
              <span>Suspect Registry</span>
            </Link>
          </div>

          {/* Quick Telemetry Indicator */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-mono text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-400 font-semibold">Active Syndicate: Rajan-Malik Network</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span>48 Graph Nodes</span>
            <span className="hidden sm:inline">•</span>
            <span>104 Inter-Entity Edges</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Section 63 BSA Certified</span>
          </div>
        </div>

        {/* ── 4 Feature Highlight Cards (1-col mobile, 2-col tablet, 4-col desktop) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-10 sm:mt-12">
          {/* Card 1: Graph Analytics */}
          <div className="group rounded-xl border border-zinc-800/90 bg-zinc-900/80 p-5 backdrop-blur-md hover:border-cyan-500/40 hover:bg-zinc-900/95 transition-all shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                <Network className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono text-cyan-400/80 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/20">
                BRANDES BFS
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
              Graph Analytics
            </h3>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Betweenness & Mule Rings
            </p>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Unmasks insulated kingpins with low degree but peak centrality, and detects 5-hop circular Hawala transaction loops.
            </p>
          </div>

          {/* Card 2: NLP Ingestion */}
          <div className="group rounded-xl border border-zinc-800/90 bg-zinc-900/80 p-5 backdrop-blur-md hover:border-fuchsia-500/40 hover:bg-zinc-900/95 transition-all shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="rounded-lg bg-fuchsia-500/10 p-2.5 text-fuchsia-400 border border-fuchsia-500/30 group-hover:scale-110 transition-transform">
                <FileSearch className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono text-fuchsia-400/80 bg-fuchsia-950/60 px-2 py-0.5 rounded border border-fuchsia-500/20">
                BNS & IPC NLP
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-fuchsia-300 transition-colors">
              NLP Ingestion
            </h3>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              FIR Entity Extraction
            </p>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Parses raw police dockets and wiretaps, auto-tagging suspects, hot vehicles, bank ledgers, and statutory sections.
            </p>
          </div>

          {/* Card 3: Section 63 BSA */}
          <div className="group rounded-xl border border-zinc-800/90 bg-zinc-900/80 p-5 backdrop-blur-md hover:border-amber-500/40 hover:bg-zinc-900/95 transition-all shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="rounded-lg bg-amber-500/10 p-2.5 text-amber-400 border border-amber-500/30 group-hover:scale-110 transition-transform">
                <Scale className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono text-amber-400/80 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/20">
                SEC 63 BSA
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
              Section 63 BSA
            </h3>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Electronic Evidence
            </p>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Full Bharatiya Sakshya Adhiniyam compliance with cryptographic audit trails, timestamp integrity, and printable dossiers.
            </p>
          </div>

          {/* Card 4: Multi-Role Views */}
          <div className="group rounded-xl border border-zinc-800/90 bg-zinc-900/80 p-5 backdrop-blur-md hover:border-emerald-500/40 hover:bg-zinc-900/95 transition-all shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <Users className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono text-emerald-400/80 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                TRI-ROLE GRID
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
              Multi-Role Personas
            </h3>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Analyst • Field • Brass
            </p>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Switch seamlessly between deep graph analytics, tactical field arrest leads, and high-level executive strategic briefings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
