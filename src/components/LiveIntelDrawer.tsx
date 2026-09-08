'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  X,
  Radio,
  AlertTriangle,
  Banknote,
  Phone,
  Car,
  Scale,
  GitBranch,
  MapPin,
  ExternalLink,
  ShieldAlert,
  Flame,
  Clock,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { usePersona } from '@/context/PersonaContext';
import { networkData } from '@/lib/mockData';

export interface ThreatEvent {
  id: string;
  type: string;
  severity: 'CRITICAL' | 'ALERT' | 'INTEL';
  title: string;
  description: string;
  timestamp: string;
  nodeId?: string;
  sourceFeed: string;
  actionLabel?: string;
}

const THREAT_FEED: ThreatEvent[] = [
  {
    id: 'th-101',
    type: 'FINANCIAL INTERDICTION',
    severity: 'CRITICAL',
    title: '1930 Helpline Flagged Fund Diversion',
    description: '1930 Helpline alert: ₹3.2L routed through mule account ICICI-4912 linked to S. Khan network.',
    timestamp: '2m ago',
    nodeId: 's-006', // Sameer Khan (Mule)
    sourceFeed: 'I4C / CFCFRMS LIVE',
    actionLabel: 'Inspect Mule Node',
  },
  {
    id: 'th-102',
    type: 'IMEI HOP DETECTED',
    severity: 'ALERT',
    title: 'Burner SIM Activation Event',
    description: 'Suspect "V. Khan" activated new burner SIM (+91 98210 XXXXX) in Outer Delhi telecom sector.',
    timestamp: '7m ago',
    nodeId: 'p-001', // Phone #1
    sourceFeed: 'DOT CDR TAP #902',
    actionLabel: 'Trace Telecom Node',
  },
  {
    id: 'th-103',
    type: 'LOOKOUT MATCH',
    severity: 'ALERT',
    title: 'Fastag Toll Trigger: Transit Alert',
    description: 'Vehicle MH-12-XX-4410 flagged at Khalapur Toll Plaza; Rajan syndicate transit link confirmed.',
    timestamp: '14m ago',
    nodeId: 'v-001', // Black Fortuner
    sourceFeed: 'HIGHWAY FASTAG MESH',
    actionLabel: 'Track Motor Asset',
  },
  {
    id: 'th-104',
    type: 'BSA COMPLIANCE',
    severity: 'INTEL',
    title: 'Tamper-Evident Courtroom Ledger',
    description: 'Case dossier SHA-256 evidence hash logged under Section 63 BSA for Master Docket SIH26189.',
    timestamp: '26m ago',
    nodeId: 's-001', // Vikram "Cobra" Rajan
    sourceFeed: 'NCRB DIGITAL VAULT',
    actionLabel: 'Verify Docket Hash',
  },
  {
    id: 'th-105',
    type: 'MULE LOOP ALERT',
    severity: 'CRITICAL',
    title: 'Circular Hawala Layering Loop',
    description: '3-hop cyclic fund transfer detected by DFS engine across 5 layered mule accounts (₹24.5L total).',
    timestamp: '38m ago',
    nodeId: 's-008', // Deepak Yadav (Mule)
    sourceFeed: 'FINANCIAL FORENSICS AI',
    actionLabel: 'Isolate Cyclic Ring',
  },
  {
    id: 'th-106',
    type: 'GEO-FENCE BREACH',
    severity: 'CRITICAL',
    title: 'Absconding Suspect Geo-Ping',
    description: 'Suspect F. Qureshi (Phantom) pinged near Lonavala-Pune Expressway hub in violation of warrant.',
    timestamp: '49m ago',
    nodeId: 's-010', // Farhan Qureshi (Absconding Mule)
    sourceFeed: 'TOWER TRIANGULATION',
    actionLabel: 'View Fugitive Lead',
  },
  {
    id: 'th-107',
    type: 'COMMUNITY MERGE',
    severity: 'INTEL',
    title: 'Broker Cross-Talk Intercept',
    description: 'Priya Deshmukh syndicate network detected coordinating with Mumbai Hawala cluster operatives.',
    timestamp: '1h ago',
    nodeId: 's-003', // Priya Deshmukh (Broker)
    sourceFeed: 'NCRB GRAPH ENGINE',
    actionLabel: 'Inspect Broker Node',
  },
];

export default function LiveIntelDrawer() {
  const router = useRouter();
  const pathname = usePathname();
  const { isLiveIntelOpen, setIsLiveIntelOpen, setPersona, setFocusNodeId } = usePersona();
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'CRITICAL' | 'ALERT' | 'INTEL'>('ALL');
  const [readAlerts, setReadAlerts] = useState<Set<string>>(new Set());

  // Handle ESC key press to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLiveIntelOpen) {
        setIsLiveIntelOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLiveIntelOpen, setIsLiveIntelOpen]);

  // Lock body scroll when drawer is open on mobile
  useEffect(() => {
    if (isLiveIntelOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLiveIntelOpen]);

  const handleInspect = (nodeId?: string, alertId?: string) => {
    if (alertId) {
      setReadAlerts((prev) => new Set([...prev, alertId]));
    }

    if (!nodeId) {
      setIsLiveIntelOpen(false);
      return;
    }

    // Set focus node in context
    setFocusNodeId(nodeId);
    // Switch to analyst view so canvas is shown
    setPersona('analyst');
    // Close live intel drawer
    setIsLiveIntelOpen(false);

    // If not on graph canvas page, route to home
    if (pathname !== '/') {
      router.push('/');
    } else {
      // Scroll to graph workspace if on home
      const graphEl = document.getElementById('graph-workspace');
      if (graphEl) {
        graphEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const filteredEvents = THREAT_FEED.filter((item) => {
    if (filterSeverity === 'ALL') return true;
    return item.severity === filterSeverity;
  });

  const getSeverityBadge = (severity: ThreatEvent['severity']) => {
    switch (severity) {
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40">
            <Flame className="w-3 h-3 text-rose-400 animate-pulse" />
            CRITICAL
          </span>
        );
      case 'ALERT':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            ALERT
          </span>
        );
      case 'INTEL':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Radio className="w-3 h-3 text-cyan-400" />
            INTEL
          </span>
        );
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'FINANCIAL INTERDICTION':
      case 'MULE LOOP ALERT':
        return <Banknote className="w-4 h-4 text-emerald-400" />;
      case 'IMEI HOP DETECTED':
        return <Phone className="w-4 h-4 text-violet-400" />;
      case 'LOOKOUT MATCH':
        return <Car className="w-4 h-4 text-amber-400" />;
      case 'BSA COMPLIANCE':
        return <Scale className="w-4 h-4 text-cyan-400" />;
      case 'GEO-FENCE BREACH':
        return <MapPin className="w-4 h-4 text-rose-400" />;
      default:
        return <GitBranch className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/75 backdrop-blur-sm z-[90] transition-opacity duration-300 ${
          isLiveIntelOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsLiveIntelOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-over Drawer Panel */}
      <aside
        className={`fixed inset-y-0 right-0 h-screen h-[100dvh] w-full sm:w-[480px] lg:w-[520px] max-w-full bg-slate-950 border-l border-slate-800 shadow-2xl z-[100] flex flex-col backdrop-blur-xl transition-transform duration-300 ease-in-out select-none ${
          isLiveIntelOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Live Threat Stream Drawer"
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800/90 flex items-start justify-between bg-slate-950/90 flex-shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <h2 className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">
                Live Threat Stream
              </h2>
            </div>
            <p className="text-[11px] font-mono text-zinc-400 tracking-tight">
              I4C &amp; CFCFRMS TELEMETRY FEED
            </p>
          </div>

          <button
            onClick={() => setIsLiveIntelOpen(false)}
            className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
            title="Close Drawer (Esc)"
            aria-label="Close Drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Severity Filter Chips & Status Strip */}
        <div className="px-4 py-2.5 border-b border-zinc-800/80 bg-zinc-950 flex items-center justify-between gap-2 flex-shrink-0">
          <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
            <Filter className="w-3 h-3 text-zinc-500" />
            <span>FILTER:</span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {(['ALL', 'CRITICAL', 'ALERT', 'INTEL'] as const).map((level) => {
              const active = filterSeverity === level;
              return (
                <button
                  key={level}
                  onClick={() => setFilterSeverity(level)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-slate-200'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Threat Feed List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 no-scrollbar">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pb-1">
            <span>SHOWING {filteredEvents.length} VERIFIED INCIDENTS</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              POLLING SYNC OK
            </span>
          </div>

          {filteredEvents.map((event) => {
            const isRead = readAlerts.has(event.id);
            const targetNode = event.nodeId
              ? networkData.nodes.find((n) => n.id === event.nodeId)
              : null;

            return (
              <div
                key={event.id}
                className={`p-3.5 rounded-xl border transition-all space-y-2.5 relative ${
                  event.severity === 'CRITICAL'
                    ? 'bg-rose-950/20 border-rose-500/30 hover:border-rose-500/50'
                    : event.severity === 'ALERT'
                    ? 'bg-amber-950/15 border-amber-500/30 hover:border-amber-500/50'
                    : 'bg-zinc-900/60 border-zinc-800 hover:border-cyan-500/30'
                } ${isRead ? 'opacity-70' : 'opacity-100'}`}
              >
                {/* Event Top Bar */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 flex-shrink-0">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-zinc-400 font-semibold block truncate">
                        {event.type}
                      </span>
                      <span className="text-xs font-bold text-slate-100 block truncate">
                        {event.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {getSeverityBadge(event.severity)}
                  </div>
                </div>

                {/* Event Description */}
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {event.description}
                </p>

                {/* Event Metadata & Action */}
                <div className="flex items-center justify-between pt-1 border-t border-zinc-800/60 text-[11px]">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-zinc-500" />
                      {event.timestamp}
                    </span>
                    <span>•</span>
                    <span className="truncate max-w-[110px]">{event.sourceFeed}</span>
                  </div>

                  {event.nodeId && (
                    <button
                      onClick={() => handleInspect(event.nodeId, event.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold transition-colors cursor-pointer"
                      title={`Focus node ${event.nodeId} on graph canvas`}
                    >
                      <span>{event.actionLabel || 'Inspect'}</span>
                      <ExternalLink className="w-3 h-3 text-cyan-400" />
                    </button>
                  )}
                </div>

                {/* Target Node Preview Tag if available */}
                {targetNode && (
                  <div className="px-2 py-1 rounded bg-zinc-950/80 border border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>ENTITY: {targetNode.name || targetNode.label}</span>
                    <span className="text-cyan-400 font-semibold">[{targetNode.id}]</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Drawer Footer Status */}
        <div className="p-3.5 border-t border-slate-800/90 bg-slate-950 text-center flex items-center justify-between text-[10px] font-mono text-zinc-500 flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
            <span>I4C INTELLIGENCE GRID v4.2</span>
          </div>
          <button
            onClick={() => setReadAlerts(new Set(THREAT_FEED.map((t) => t.id)))}
            className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer"
          >
            Mark All Read
          </button>
        </div>
      </aside>
    </>
  );
}
