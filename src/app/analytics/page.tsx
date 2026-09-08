'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Landmark,
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  ShieldAlert,
  TrendingUp,
  FileSpreadsheet,
  Download,
  Calendar,
  ExternalLink,
  Search,
  CheckCircle2,
  DollarSign,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  User,
} from 'lucide-react';
import { networkData } from '@/lib/mockData';
import { NetworkNode, NetworkEdge } from '@/lib/types';
import { detectMuleRings } from '@/lib/graphAnalysis';

export default function AnalyticsPage() {
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [ledgerSearch, setLedgerSearch] = useState('');
  const [ledgerFilter, setLedgerFilter] = useState<'All' | 'MuleRing' | 'HighValue'>('All');

  // Find all financial transfer edges
  const financialEdges = useMemo(() => {
    return networkData.edges.filter((e) => e.type === 'TRANSFERRED_MONEY');
  }, []);

  // Compute total volume
  const totalVolume = useMemo(() => {
    return financialEdges.reduce((sum, e) => sum + (e.amount || 0), 0);
  }, [financialEdges]);

  // Detected mule rings
  const detectedRings = useMemo(() => {
    return detectMuleRings(networkData);
  }, []);

  // 5-step mule loop details
  const muleRingSteps = useMemo(() => {
    return [
      {
        step: 1,
        sourceId: 's-006',
        targetId: 's-007',
        edgeId: 'e-005',
        amount: 500000,
        timestamp: '2026-08-10T10:00:00Z',
        stage: 'Placement & Initial Smurfing',
        anomaly: 'Sub-Threshold Transfer (Below ₹10L AML Rule)',
        hash: 'TX-HAWALA-88102A',
      },
      {
        step: 2,
        sourceId: 's-007',
        targetId: 's-008',
        edgeId: 'e-006',
        amount: 480000,
        timestamp: '2026-08-11T11:30:00Z',
        stage: 'Layering Hop 1 (Velocity Route)',
        anomaly: '25.5 Hr Rapid Turnover Velocity',
        hash: 'TX-HAWALA-91044B',
      },
      {
        step: 3,
        sourceId: 's-008',
        targetId: 's-009',
        edgeId: 'e-007',
        amount: 450000,
        timestamp: '2026-08-12T09:45:00Z',
        stage: 'Layering Hop 2 (Inter-Bank Structuring)',
        anomaly: 'Split Transaction Structuring',
        hash: 'TX-HAWALA-33120C',
      },
      {
        step: 4,
        sourceId: 's-009',
        targetId: 's-010',
        edgeId: 'e-008',
        amount: 420000,
        timestamp: '2026-08-13T14:20:00Z',
        stage: 'Layering Hop 3 (Absconding Transit)',
        anomaly: 'Funds routed to Absconding Mule (F. Qureshi)',
        hash: 'TX-HAWALA-47192D',
      },
      {
        step: 5,
        sourceId: 's-010',
        targetId: 's-006',
        edgeId: 'e-009',
        amount: 800000,
        timestamp: '2026-08-14T16:00:00Z',
        stage: 'Integration & Closed Loop Return',
        anomaly: 'CIRCULAR RECOVERY: 160% Capital Return',
        hash: 'TX-HAWALA-77201E',
      },
    ];
  }, []);

  const totalMuleRingVolume = useMemo(() => {
    return muleRingSteps.reduce((sum, s) => sum + s.amount, 0);
  }, [muleRingSteps]);

  // All bank accounts
  const bankAccounts = useMemo(() => {
    return networkData.nodes.filter((n) => n.type === 'BankAccount');
  }, []);

  // Filter ledger transactions
  const filteredLedger = useMemo(() => {
    const muleEdgeIds = new Set(muleRingSteps.map((s) => s.edgeId));

    return financialEdges.filter((edge) => {
      if (ledgerFilter === 'MuleRing' && !muleEdgeIds.has(edge.id)) return false;
      if (ledgerFilter === 'HighValue' && (edge.amount || 0) < 1000000) return false;

      if (ledgerSearch.trim()) {
        const q = ledgerSearch.toLowerCase().trim();
        const srcNode = networkData.nodes.find((n) => n.id === edge.source);
        const tgtNode = networkData.nodes.find((n) => n.id === edge.target);

        const matchSrc = (srcNode?.name || srcNode?.label || edge.source).toLowerCase().includes(q);
        const matchTgt = (tgtNode?.name || tgtNode?.label || edge.target).toLowerCase().includes(q);
        const matchAmount = (edge.amount || 0).toString().includes(q);

        return matchSrc || matchTgt || matchAmount;
      }

      return true;
    });
  }, [financialEdges, ledgerFilter, ledgerSearch, muleRingSteps]);

  const activeStep = muleRingSteps[selectedStepIndex];
  const activeSourceNode = networkData.nodes.find((n) => n.id === activeStep.sourceId);
  const activeTargetNode = networkData.nodes.find((n) => n.id === activeStep.targetId);

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 text-slate-200 p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
              Financial Forensics & Hawala Matrix
            </h1>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
              AML DETECTION SUITE
            </span>
          </div>
          <p className="text-zinc-400 text-sm mt-1">
            Automated cycle detection, structured layering analysis, and illicit financial circulation tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>View Network Topology</span>
          </Link>

          <button
            onClick={() =>
              alert(
                'Financial Forensics Audit Dossier compiled.\nSummary saved to: /exports/audit_shadowlink_financials.csv'
              )
            }
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 text-xs font-bold transition-all shadow-sm shadow-amber-500/10"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Audit Trail</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Total Volume Flagged</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">
              ₹{(totalVolume / 10000000).toFixed(2)} Cr
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Across {financialEdges.length} Tracked Transfers</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Mule Loop Velocity</div>
            <div className="text-2xl font-bold text-amber-400 mt-1">
              ₹{(totalMuleRingVolume / 100000).toFixed(2)} Lakhs
            </div>
            <div className="text-[11px] text-zinc-400 mt-0.5">5 Hops Closed Circuit</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <RefreshCw className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">High-Frequency Nodes</div>
            <div className="text-2xl font-bold text-cyan-400 mt-1">10 Accounts</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">5 Mules + 5 Front Ledgers</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Landmark className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Layering Depth</div>
            <div className="text-2xl font-bold text-rose-400 mt-1">5 Hops</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">99.2% Circular Anomaly Score</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Featured Section: 5-Node Mule Ring Breakdown */}
      <div className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-amber-500/5 via-zinc-900/60 to-zinc-950 p-6 space-y-6 shadow-xl shadow-amber-500/5">
        {/* Banner Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-ping"></span>
              <h2 className="text-lg font-bold text-amber-300 tracking-wide uppercase">
                Active Forensic Incident: 5-Node Closed Mule Ring
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Deterministic cycle detection identified a closed fund rotation between operatives s-006, s-007, s-008, s-009, and s-010.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-mono font-bold">
              LOOP SIGNATURE: S-006 &rarr; S-007 &rarr; S-008 &rarr; S-009 &rarr; S-010 &rarr; S-006
            </span>
          </div>
        </div>

        {/* Step-by-Step Flow Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {muleRingSteps.map((item, idx) => {
            const isSelected = selectedStepIndex === idx;
            const src = networkData.nodes.find((n) => n.id === item.sourceId);
            const tgt = networkData.nodes.find((n) => n.id === item.targetId);

            return (
              <button
                key={item.step}
                onClick={() => setSelectedStepIndex(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all relative ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500 shadow-md shadow-amber-500/10'
                    : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded ${
                      isSelected ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    HOP 0{item.step}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {new Date(item.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                    <span className="truncate">{src?.label}</span>
                    <ArrowRight className="w-3 h-3 text-amber-400 flex-shrink-0 mx-1" />
                    <span className="truncate">{tgt?.label}</span>
                  </div>

                  <div className="text-base font-bold font-mono text-amber-400">
                    ₹{(item.amount / 100000).toFixed(1)}L
                  </div>

                  <div className="text-[10px] text-zinc-400 truncate">
                    {item.stage}
                  </div>
                </div>

                {isSelected && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-amber-500 rotate-45"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Inspection Card for Active Step */}
        <div className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-zinc-800 font-mono text-xs text-amber-400 font-bold">
                STAGE DETAIL: HOP {activeStep.step} OF 5
              </span>
              <span className="text-xs font-semibold text-slate-200">{activeStep.stage}</span>
            </div>

            <div className="text-sm text-zinc-300 leading-relaxed">
              Transfer of <strong className="text-amber-400">₹{activeStep.amount.toLocaleString('en-IN')}</strong> executed from{' '}
              <span className="text-cyan-300 font-medium">{activeSourceNode?.name} ({activeSourceNode?.alias || activeStep.sourceId})</span>{' '}
              to <span className="text-cyan-300 font-medium">{activeTargetNode?.name} ({activeTargetNode?.alias || activeStep.targetId})</span>.
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-1">
              <span>TX HASH: <span className="text-zinc-300">{activeStep.hash}</span></span>
              <span>TIMESTAMP: <span className="text-zinc-300">{new Date(activeStep.timestamp).toLocaleString('en-IN')}</span></span>
              <span className="text-rose-400 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                {activeStep.anomaly}
              </span>
            </div>
          </div>

          <div className="flex sm:flex-col gap-2 w-full md:w-auto flex-shrink-0">
            <Link
              href={`/records`}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Inspect Suspect Dossier</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Bank Accounts Index & Transaction Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Registered Bank Accounts */}
        <div className="lg:col-span-1 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
                Linked Bank Accounts ({bankAccounts.length})
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
              10 LEDGERS
            </span>
          </div>

          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {bankAccounts.map((acc) => {
              // Find who owns this account
              const ownerEdge = networkData.edges.find(
                (e) => e.target === acc.id && e.type === 'REGISTERED_TO'
              );
              const ownerNode = ownerEdge
                ? networkData.nodes.find((n) => n.id === ownerEdge.source)
                : null;

              return (
                <div
                  key={acc.id}
                  className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800/80 hover:border-zinc-700 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-200">{acc.bank || acc.label}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                        acc.riskScore >= 70
                          ? 'bg-rose-500/20 text-rose-300'
                          : acc.riskScore >= 50
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      RISK {acc.riskScore}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                    <span>{acc.accountNumber || acc.label}</span>
                    <span className="text-zinc-500">{acc.id}</span>
                  </div>

                  {ownerNode && (
                    <div className="pt-1 border-t border-zinc-800/60 flex items-center justify-between text-[11px]">
                      <span className="text-zinc-500">Holder:</span>
                      <span className="text-cyan-300 font-medium">
                        {ownerNode.name || ownerNode.label} ({ownerNode.role || 'Operative'})
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Full Suspicious Financial Ledger */}
        <div className="lg:col-span-2 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
                  Suspicious Transaction Ledger
                </h3>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Real-time transaction forensics stream with illicit flow flags
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() => setLedgerFilter('All')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  ledgerFilter === 'All'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                All ({financialEdges.length})
              </button>
              <button
                onClick={() => setLedgerFilter('MuleRing')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  ledgerFilter === 'MuleRing'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                Mule Ring (5)
              </button>
              <button
                onClick={() => setLedgerFilter('HighValue')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  ledgerFilter === 'HighValue'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                &ge; ₹10L
              </button>
            </div>
          </div>

          {/* Search bar for ledger */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
            <input
              type="text"
              value={ledgerSearch}
              onChange={(e) => setLedgerSearch(e.target.value)}
              placeholder="Filter by account, suspect name, or amount..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
            />
          </div>

          {/* Transaction Rows */}
          <div className="overflow-x-auto rounded-lg border border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900/90 border-b border-zinc-800 text-zinc-400 uppercase text-[10px] font-mono">
                <tr>
                  <th className="px-3 py-2 font-semibold">Tx ID</th>
                  <th className="px-3 py-2 font-semibold">Remitter (Origin)</th>
                  <th className="px-3 py-2 font-semibold">Beneficiary (Target)</th>
                  <th className="px-3 py-2 font-semibold">Amount (INR)</th>
                  <th className="px-3 py-2 font-semibold">Date</th>
                  <th className="px-3 py-2 text-right font-semibold">AML Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 bg-zinc-900/20 font-sans">
                {filteredLedger.map((tx) => {
                  const src = networkData.nodes.find((n) => n.id === tx.source);
                  const tgt = networkData.nodes.find((n) => n.id === tx.target);
                  const isMuleHop = muleRingSteps.some((s) => s.edgeId === tx.id);
                  const isHighValue = (tx.amount || 0) >= 1000000;

                  return (
                    <tr key={tx.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="px-3 py-2.5 font-mono text-zinc-500 text-[11px]">{tx.id}</td>
                      <td className="px-3 py-2.5">
                        <span className="font-semibold text-slate-200">{src?.name || src?.label}</span>
                        <span className="text-[10px] text-zinc-500 block font-mono">{tx.source}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="font-semibold text-slate-200">{tgt?.name || tgt?.label}</span>
                        <span className="text-[10px] text-zinc-500 block font-mono">{tx.target}</span>
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-amber-400">
                        ₹{(tx.amount || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-3 py-2.5 text-zinc-400 text-[11px]">
                        {tx.timestamp ? new Date(tx.timestamp).toLocaleDateString('en-IN') : '—'}
                      </td>
                      <td className="px-3 py-2.5 text-right">
                        {isMuleHop ? (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                            CIRCULAR MULE
                          </span>
                        ) : isHighValue ? (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                            HIGH VALUE HAWALA
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono text-zinc-400 bg-zinc-800">
                            STRUCTURING
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
