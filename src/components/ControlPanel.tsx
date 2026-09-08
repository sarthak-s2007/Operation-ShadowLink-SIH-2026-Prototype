'use client';

import { useState } from 'react';
import { Search, Zap, Crown, GitBranch, Network, RotateCcw, Route, ChevronDown } from 'lucide-react';
import { NetworkNode } from '@/lib/types';

interface ControlPanelProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onDetectKingpin: () => void;
  onTraceMuleRing: () => void;
  onCommunityPartition: () => void;
  onResetHighlights: () => void;
  suspects: NetworkNode[];
  onTracePath: (source: string, target: string) => void;
  onToggleCollapse?: () => void;
}

const FILTER_OPTIONS = [
  { key: 'All', label: 'All' },
  { key: 'Suspect', label: 'Suspects' },
  { key: 'BankAccount', label: 'Bank Accounts' },
  { key: 'Phone', label: 'Phones' },
  { key: 'Vehicle', label: 'Vehicles' },
  { key: 'Location', label: 'Locations' },
];

export default function ControlPanel({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  onDetectKingpin,
  onTraceMuleRing,
  onCommunityPartition,
  onResetHighlights,
  suspects,
  onTracePath,
  onToggleCollapse,
}: ControlPanelProps) {
  const [pathSource, setPathSource] = useState('');
  const [pathTarget, setPathTarget] = useState('');

  const handleTracePath = () => {
    if (pathSource && pathTarget && pathSource !== pathTarget) {
      onTracePath(pathSource, pathTarget);
    }
  };

  const selectClasses =
    'w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-colors appearance-none cursor-pointer';

  return (
    <div className="flex flex-col gap-4 p-4 bg-zinc-950 border-r border-zinc-800 h-full overflow-y-auto select-none">
      {/* Panel Header with Collapse Toggle */}
      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span className="text-xs font-mono font-bold text-slate-200 tracking-wider uppercase">
            Analyst Controls
          </span>
        </div>
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="flex items-center gap-1 px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-cyan-400 text-xs font-mono transition-all"
            title="Collapse sidebar to maximize canvas width (<)"
          >
            <span>&lt;</span>
            <span className="text-[10px] hidden sm:inline">HIDE</span>
          </button>
        )}
      </div>
      {/* Search */}
      <div>
        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">
          Search Entities
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search suspects, aliases, phones..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-colors"
          />
        </div>
      </div>

      {/* Filter chips */}
      <div>
        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">
          Entity Type
        </label>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f.key}
              onClick={() => onFilterChange(f.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                activeFilter === f.key
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Quick Analysis */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-amber-500" />
          <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Quick Analysis
          </label>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={onDetectKingpin}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 text-sm font-medium"
          >
            <Crown className="w-4 h-4" />
            Detect Kingpin
          </button>
          <button
            onClick={onTraceMuleRing}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-all duration-200 text-sm font-medium"
          >
            <GitBranch className="w-4 h-4" />
            Trace Mule Ring
          </button>
          <button
            onClick={onCommunityPartition}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 transition-all duration-200 text-sm font-medium"
          >
            <Network className="w-4 h-4" />
            Community Partitioning
          </button>
          <button
            onClick={onResetHighlights}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg border border-zinc-700 text-zinc-400 hover:bg-zinc-800 transition-all duration-200 text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reset View
          </button>
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Pathfinder */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Route className="w-4 h-4 text-cyan-400" />
          <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Trace Path
          </label>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="relative">
            <select
              value={pathSource}
              onChange={(e) => setPathSource(e.target.value)}
              className={selectClasses}
            >
              <option value="" className="bg-zinc-900 text-zinc-500">Source suspect…</option>
              {suspects.map((s) => (
                <option key={s.id} value={s.id} className="bg-zinc-900">
                  {s.name || s.label} {s.alias ? `"${s.alias}"` : ''}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={pathTarget}
              onChange={(e) => setPathTarget(e.target.value)}
              className={selectClasses}
            >
              <option value="" className="bg-zinc-900 text-zinc-500">Target suspect…</option>
              {suspects.map((s) => (
                <option key={s.id} value={s.id} className="bg-zinc-900">
                  {s.name || s.label} {s.alias ? `"${s.alias}"` : ''}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
          <button
            onClick={handleTracePath}
            disabled={!pathSource || !pathTarget || pathSource === pathTarget}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all duration-200 text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Route className="w-4 h-4" />
            Trace Shortest Path
          </button>
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Legend */}
      <div>
        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 block">
          Node Legend
        </label>
        <div className="flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-500 inline-block" />
            <span className="text-zinc-400">Suspect</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
            <span className="text-zinc-400">Bank Account</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rotate-45 bg-violet-500 inline-block" />
            <span className="text-zinc-400">Phone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-red-500 inline-block" />
            <span className="text-zinc-400">Vehicle</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
            <span className="text-zinc-400">Location</span>
          </div>
        </div>
      </div>
    </div>
  );
}
