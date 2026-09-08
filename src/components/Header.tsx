'use client';

import { useState } from 'react';
import { Shield, AlertTriangle, Users, Banknote, ChevronUp, ChevronDown, Activity, ArrowUp } from 'lucide-react';

interface HeaderProps {
  isCollapsible?: boolean;
  onScrollToHero?: () => void;
}

export default function Header({ isCollapsible = true, onScrollToHero }: HeaderProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className="h-5 bg-zinc-950 border-b border-zinc-900 flex items-center justify-between px-3 text-[10px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          {onScrollToHero && (
            <button
              onClick={onScrollToHero}
              className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
            >
              <ArrowUp className="w-3 h-3" />
              <span>HERO & MISSION BRIEF</span>
            </button>
          )}
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-600">METRICS COLLAPSED (48 NODES • 6 HIGH-RISK • 3 SYNDICATES • ₹2.4 CR)</span>
        </div>
        <button
          onClick={() => setIsCollapsed(false)}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>SHOW STRIP</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-10 bg-zinc-950/95 border-b border-zinc-800/80 px-3 flex items-center justify-between text-xs select-none flex-shrink-0">
      {/* Inline Badges Single Row */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {onScrollToHero && (
          <button
            onClick={onScrollToHero}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-bold transition-all mr-1 cursor-pointer"
            title="Scroll up to Landing Hero Section & Video"
          >
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>HERO BRIEF</span>
          </button>
        )}

        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400">
          <Activity className="w-3 h-3 text-cyan-400" />
          <span className="font-bold text-slate-200">OP SHADOWLINK</span>
        </div>

        <div className="flex items-center gap-2 text-zinc-600 font-mono text-xs">
          {/* 48 Suspects */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold text-[11px]">
            <Users className="w-3 h-3 text-cyan-400" />
            <span>48 Suspects</span>
          </div>

          <span>•</span>

          {/* 6 High-Risk */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 font-bold text-[11px]">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>6 High-Risk</span>
          </div>

          <span>•</span>

          {/* 3 Syndicates */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-[11px]">
            <Shield className="w-3 h-3 text-amber-400" />
            <span>3 Syndicates</span>
          </div>

          <span>•</span>

          {/* ₹2.4 Cr Flagged */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold text-[11px]">
            <Banknote className="w-3 h-3 text-emerald-400" />
            <span>₹2.4 Cr Flagged</span>
          </div>
        </div>
      </div>

      {/* Right Controls: Collapse Strip Toggle */}
      {isCollapsible && (
        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <button
            onClick={() => setIsCollapsed(true)}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            title="Collapse metric strip to maximize graph height"
          >
            <span>MINIMIZE</span>
            <ChevronUp className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
