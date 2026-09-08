'use client';

import { useState } from 'react';
import { Shield, AlertTriangle, Users, Banknote, ChevronUp, ChevronDown, Activity } from 'lucide-react';

interface HeaderProps {
  isCollapsible?: boolean;
}

export default function Header({ isCollapsible = true }: HeaderProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className="h-6 sm:h-5 bg-zinc-950 border-b border-zinc-900 flex items-center justify-between px-2 sm:px-3 text-[10px] font-mono text-zinc-500 overflow-hidden">
        <div className="flex items-center gap-2 truncate pr-2">
          <span className="text-zinc-500 truncate">METRICS COLLAPSED (48 NODES • 6 HIGH-RISK • 3 SYNDICATES • ₹2.4 CR)</span>
        </div>
        <button
          onClick={() => setIsCollapsed(false)}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors flex-shrink-0 cursor-pointer"
        >
          <span>SHOW STRIP</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-10 bg-zinc-950/95 border-b border-zinc-800/80 px-2 sm:px-3 flex items-center justify-between text-xs select-none flex-shrink-0 w-full overflow-hidden">
      {/* Telemetry Scroll Container (Smooth swiping on mobile) */}
      <div className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto no-scrollbar py-1 pr-2">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] sm:text-[11px] font-mono text-zinc-400 flex-shrink-0">
          <Activity className="w-3 h-3 text-cyan-400" />
          <span className="font-bold text-slate-200 whitespace-nowrap">OP SHADOWLINK</span>
        </div>

        <div className="flex items-center gap-2 text-zinc-600 font-mono text-xs flex-shrink-0">
          {/* 48 Suspects */}
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold text-[10px] sm:text-[11px] whitespace-nowrap">
            <Users className="w-3 h-3 text-cyan-400" />
            <span>48 Suspects</span>
          </div>

          <span className="hidden sm:inline">•</span>

          {/* 6 High-Risk */}
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 font-bold text-[10px] sm:text-[11px] whitespace-nowrap">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>6 High-Risk</span>
          </div>

          <span className="hidden sm:inline">•</span>

          {/* 3 Syndicates */}
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-[10px] sm:text-[11px] whitespace-nowrap">
            <Shield className="w-3 h-3 text-amber-400" />
            <span>3 Syndicates</span>
          </div>

          <span className="hidden sm:inline">•</span>

          {/* ₹2.4 Cr Flagged */}
          <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold text-[10px] sm:text-[11px] whitespace-nowrap">
            <Banknote className="w-3 h-3 text-emerald-400" />
            <span>₹2.4 Cr Flagged</span>
          </div>
        </div>
      </div>

      {/* Right Controls: Collapse Strip Toggle */}
      {isCollapsible && (
        <div className="flex items-center gap-2 flex-shrink-0 pl-1">
          <button
            onClick={() => setIsCollapsed(true)}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
            title="Collapse metric strip to maximize graph height"
          >
            <span className="hidden sm:inline">MINIMIZE</span>
            <ChevronUp className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
