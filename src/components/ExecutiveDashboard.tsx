'use client';

import { useState } from 'react';
import {
  Building2,
  Shield,
  TrendingUp,
  MapPin,
  Landmark,
  FileCheck2,
  AlertCircle,
  BarChart3,
  Layers,
  ArrowRight,
  Download,
  CheckCircle2,
  Lock,
  Globe2,
} from 'lucide-react';
import { networkData } from '@/lib/mockData';

export default function ExecutiveDashboard() {
  const [approvedAction, setApprovedAction] = useState<string | null>(null);

  const handleApproveDirective = (title: string) => {
    setApprovedAction(`Strategic Directive Approved: "${title}" transmitted to Field Command.`);
    setTimeout(() => setApprovedAction(null), 5000);
  };

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 text-slate-200 p-6 space-y-6">
      {/* Executive Briefing Header */}
      <div className="p-5 rounded-xl bg-gradient-to-r from-amber-950/40 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl shadow-amber-500/5">
        <div>
          <div className="flex items-center gap-2.5">
            <Building2 className="w-6 h-6 text-amber-400" />
            <h1 className="text-xl font-bold text-amber-300 tracking-wide uppercase">
              NCRB Executive Strategic Briefing // Director-General Overview
            </h1>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
              CLASSIFIED // EYES ONLY
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            High-level syndicate partition metrics, interstate jurisdictional tracking, asset seizure vectors, and multi-agency operational status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              alert(
                'Executive Cabinet Briefing Packet generated (PDF).\nReference: NCRB-SHADOWLINK-EXEC-2026.pdf'
              )
            }
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 text-xs font-bold transition-colors shadow-sm shadow-amber-500/10"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate Cabinet Briefing</span>
          </button>
        </div>
      </div>

      {/* Approval Success Alert */}
      {approvedAction && (
        <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-xs font-semibold flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{approvedAction}</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400">DG-NCRB AUTHORIZATION STAMP: 26189-AUTH</span>
        </div>
      )}

      {/* High-Level Executive KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Syndicate Headcount</div>
            <div className="text-2xl font-bold text-slate-100 mt-1">48 Entities</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">25 Core + 23 Assets</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Total Hawala Volume</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">₹2.40 Crore</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Flagged for Seizure</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Capital Under Freezing</div>
            <div className="text-2xl font-bold text-amber-400 mt-1">₹1.64 Crore</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">68.3% Recovery Vector</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Identified Sub-Rings</div>
            <div className="text-2xl font-bold text-rose-400 mt-1">3 Syndicates</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">1 Primary + 2 Auxiliary</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Section 1: Syndicate Hierarchy & Distribution Breakdown */}
      <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
              Syndicate Cluster Distribution & Operational Share
            </h2>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
            COMMUNITY PARTITION ANALYSIS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Cluster 0 */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-cyan-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 font-mono">SYNDICATE WING A</span>
              <span className="text-xs font-bold text-slate-200">42% Share</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 rounded-full" style={{ width: '42%' }} />
            </div>
            <h3 className="font-bold text-sm text-slate-100">Rajan Core Command & Control</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Headed by Kingpin Vikram Rajan (@ &quot;Cobra&quot;) through handler Arjun Malik. Coordinates high-level Hawala settlement and logistics.
            </p>
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Nodes: 15 Members</span>
              <span className="text-rose-400 font-bold">Threat: Critical</span>
            </div>
          </div>

          {/* Cluster 1 */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 font-mono">SYNDICATE WING B</span>
              <span className="text-xs font-bold text-slate-200">32% Share</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '32%' }} />
            </div>
            <h3 className="font-bold text-sm text-slate-100">Priya Deshmukh Financial Wing</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Manages corporate shell bank accounts (HDFC, ICICI, Yes Bank) and Lonavala farmhouse operations. Primary laundering channel for forged securities.
            </p>
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Nodes: 14 Members</span>
              <span className="text-amber-400 font-bold">Threat: Elevated</span>
            </div>
          </div>

          {/* Cluster 2 */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-violet-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-violet-300 font-mono">SYNDICATE WING C</span>
              <span className="text-xs font-bold text-slate-200">26% Share</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-violet-500 rounded-full" style={{ width: '26%' }} />
            </div>
            <h3 className="font-bold text-sm text-slate-100">Closed Mule Laundering Matrix</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Consists of 5 frontline mules executing circular sub-threshold transfers (₹5L - ₹8L). Rapid fund velocity designed to evade automated PMLA alerts.
            </p>
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Nodes: 7 Members (5 Mules)</span>
              <span className="text-violet-400 font-bold">Threat: Active Circuit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Interstate Movement & Hawala Corridors Chart */}
      <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-400" />
            <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
              Interstate Jurisdictional Corridors & Movement Matrix
            </h2>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
            4 STATE POLICE FORCES ENGAGED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-cyan-400">Maharashtra Belt</span>
              <span className="text-rose-400 text-[10px] font-mono">PRIMARY HUB</span>
            </div>
            <p className="text-xs text-slate-200 font-medium">Navi Mumbai &rarr; Lonavala Expressway</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Taloja industrial warehouse serves as cash cache. Transit monitored via Innova DL-01-YY-5678 and Fortuner MH-12-XX-1234.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-cyan-400">Delhi-NCR Axis</span>
              <span className="text-amber-400 text-[10px] font-mono">FINANCIAL HUB</span>
            </div>
            <p className="text-xs text-slate-200 font-medium">Delhi &rarr; Mumbai Clearing Channel</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Punjab National Bank accounts and courier shell agencies used for layered interstate draft encashment.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-cyan-400">Karnataka Transit</span>
              <span className="text-violet-400 text-[10px] font-mono">ASSET ESCAPE</span>
            </div>
            <p className="text-xs text-slate-200 font-medium">Bengaluru &rarr; Maharashtra Corridor</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Mahindra Scorpio (KA-03-ZZ-9012) registered in Bengaluru, actively used by absconding mule Farhan Qureshi.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-cyan-400">Eastern Liaison</span>
              <span className="text-emerald-400 text-[10px] font-mono">PERIPHERAL</span>
            </div>
            <p className="text-xs text-slate-200 font-medium">Lucknow &rarr; Kolkata Recruitment</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Operatives Kanika Bose and Tarun Saxena maintain sleeper proxy bank ledgers in Canara Bank and IndusInd.
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: Executive Strategic Directives */}
      <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
              Actionable Strategic Directives (Director-General Execution)
            </h2>
          </div>
          <span className="text-[10px] font-mono text-zinc-500">SIGN-OFF REQUIRED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>Directive Alpha: Multi-Agency Joint Raid</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Authorize coordinated SWAT entry on Taloja Warehouse (MIDC) and Lonavala Safehouse. Apprehend Kingpin Vikram Rajan.
              </p>
            </div>
            <button
              onClick={() => handleApproveDirective('Simultaneous Strike on Taloja & Lonavala Hubs')}
              className="w-full py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold transition-colors"
            >
              Sign Joint Raid Authorization
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <Landmark className="w-4 h-4 text-amber-400" />
                <span>Directive Beta: FIU-IND & ED Escalation</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Transmit ₹2.40 Cr transaction ledger and the 5-node mule ring evidence dossier to Enforcement Directorate under PMLA Sec 5.
              </p>
            </div>
            <button
              onClick={() => handleApproveDirective('PMLA Sec 5 Asset Freezing Referral to FIU-IND & ED')}
              className="w-full py-2 rounded-lg bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500/30 text-amber-300 text-xs font-bold transition-colors"
            >
              Authorize PMLA Freezing Order
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <span>Directive Gamma: INTERPOL Red Corner Notice</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                File national Red Notice and request CBI-Interpol liaison for absconding mule Farhan Qureshi to prevent overseas exit.
              </p>
            </div>
            <button
              onClick={() => handleApproveDirective('INTERPOL Red Notice Filing for Farhan Qureshi')}
              className="w-full py-2 rounded-lg bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 text-rose-300 text-xs font-bold transition-colors"
            >
              Issue National Red Notice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
