'use client';

import { useRef } from 'react';
import { X, Phone, Banknote, Car, MapPin, User, Printer, Shield, Activity, Calendar } from 'lucide-react';
import { NetworkNode, NetworkEdge } from '@/lib/types';

interface DossierModalProps {
  node: NetworkNode;
  connectedNodes: NetworkNode[];
  sortedEdges: NetworkEdge[];
  allNodes: NetworkNode[];
  onClose: () => void;
}

function formatAmount(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakhs`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function formatTimestamp(ts: string): string {
  const d = new Date(ts);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getRiskBadge(score: number): { bg: string; text: string; label: string } {
  if (score >= 70) return { bg: 'bg-red-500/20 border-red-500/40', text: 'text-red-400', label: 'CRITICAL / HIGH RISK' };
  if (score >= 40) return { bg: 'bg-amber-500/20 border-amber-500/40', text: 'text-amber-400', label: 'MEDIUM SURVEILLANCE' };
  return { bg: 'bg-emerald-500/20 border-emerald-500/40', text: 'text-emerald-400', label: 'LOW RISK / PERIPHERAL' };
}

function getStatusBadge(status?: string): { bg: string; text: string } {
  switch (status) {
    case 'Active': return { bg: 'bg-emerald-500/20 border-emerald-500/40', text: 'text-emerald-400' };
    case 'Under Surveillance': return { bg: 'bg-amber-500/20 border-amber-500/40', text: 'text-amber-400' };
    case 'Absconding': return { bg: 'bg-red-500/20 border-red-500/40', text: 'text-red-400' };
    case 'Arrested': return { bg: 'bg-zinc-700/50 border-zinc-600', text: 'text-zinc-400' };
    default: return { bg: 'bg-zinc-800 border-zinc-700', text: 'text-zinc-400' };
  }
}

export default function DossierModal({
  node,
  connectedNodes,
  sortedEdges,
  allNodes,
  onClose,
}: DossierModalProps) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (!printRef.current) return;
    const printWindow = window.open('', '_blank', 'width=840,height=960');
    if (!printWindow) return;

    const coAccused = connectedNodes.filter((n) => n.type === 'Suspect');
    const transactions = sortedEdges.filter((e) => e.type === 'TRANSFERRED_MONEY');
    const calls = sortedEdges.filter((e) => e.type === 'CALLED');

    const risk = getRiskBadge(node.riskScore);
    const riskColorHex = node.riskScore >= 70 ? '#ef4444' : node.riskScore >= 40 ? '#f59e0b' : '#10b981';

    printWindow.document.write(`<!DOCTYPE html><html><head><title>NCRB Case Dossier - ${node.name || node.label} [${node.id}]</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: 'Courier New', Courier, monospace, system-ui; background: #09090b; color: #e2e8f0; padding: 36px; }
      .header { display: flex; align-items: center; gap: 24px; border-bottom: 2px solid #06b6d4; padding-bottom: 20px; margin-bottom: 24px; }
      .avatar { width: 90px; height: 90px; border-radius: 8px; border: 2px solid #06b6d4; background: #0e2a32; object-fit: cover; }
      .title { font-size: 24px; font-weight: 700; color: #06b6d4; text-transform: uppercase; }
      .subtitle { font-size: 14px; color: #94a3b8; font-style: italic; margin-top: 4px; }
      .badge { display: inline-block; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; margin-right: 6px; border: 1px solid; }
      .section-title { font-size: 13px; font-weight: 700; color: #22d3ee; text-transform: uppercase; letter-spacing: 1.5px; margin: 24px 0 10px; border-bottom: 1px dashed #27272a; padding-bottom: 6px; }
      .risk-bar { height: 10px; background: #27272a; border-radius: 3px; margin: 8px 0; overflow: hidden; }
      .risk-fill { height: 100%; }
      table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
      th { text-align: left; font-size: 11px; color: #71717a; text-transform: uppercase; padding: 6px 10px; border-bottom: 1px solid #27272a; }
      td { padding: 8px 10px; border-bottom: 1px solid #18181b; color: #d4d4d8; }
      .stamp { text-align: center; margin-top: 36px; padding: 14px; border: 2px dashed #3f3f46; color: #71717a; font-size: 11px; font-weight: 700; letter-spacing: 2px; }
      .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; font-size: 12px; }
      .meta-row { display: flex; gap: 12px; }
      .meta-label { color: #71717a; min-width: 90px; }
      .meta-value { color: #d4d4d8; font-weight: bold; }
      @media print {
        body { background: white; color: black; font-family: sans-serif; }
        .title { color: #0284c7; }
        .badge { border: 1px solid #999; }
        td, th { border-bottom: 1px solid #ddd; color: #111; }
        .section-title { color: #0369a1; border-bottom-color: #ccc; }
        .meta-label { color: #555; }
        .meta-value { color: #000; }
        .stamp { color: #333; border-color: #666; }
      }
    </style></head><body>
    <div style="font-size:10px;color:#71717a;letter-spacing:2px;margin-bottom:12px;">GOVERNMENT OF INDIA // NATIONAL CRIME RECORDS BUREAU // CONFIDENTIAL</div>
    <div class="header">
      ${node.avatarUrl ? `<img src="${node.avatarUrl}" class="avatar" alt="Avatar" />` : `<div class="avatar" style="display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;color:#06b6d4;">${(node.name || node.label)[0]}</div>`}
      <div>
        <div class="title">${node.name || node.label}</div>
        ${node.alias ? `<div class="subtitle">Known Syndicate Alias: "${node.alias}"</div>` : ''}
        <div style="margin-top:10px;">
          <span class="badge" style="background:${riskColorHex}22;color:${riskColorHex};border-color:${riskColorHex};">${risk.label} (${node.riskScore}/100)</span>
          ${node.status ? `<span class="badge" style="background:#27272a;color:#a1a1aa;border-color:#3f3f46;">STATUS: ${node.status}</span>` : ''}
          ${node.role ? `<span class="badge" style="background:#1e3a5f;color:#60a5fa;border-color:#2563eb;">ROLE: ${node.role}</span>` : ''}
        </div>
      </div>
    </div>

    <div class="section-title">I. Core Intelligence Profile</div>
    <div class="meta-grid">
      <div class="meta-row"><span class="meta-label">RECORD ID:</span><span class="meta-value">${node.id}</span></div>
      <div class="meta-row"><span class="meta-label">ENTITY TYPE:</span><span class="meta-value">${node.type}</span></div>
      <div class="meta-row"><span class="meta-label">PHONE NO:</span><span class="meta-value">${node.phone || 'Classified / Burner'}</span></div>
      <div class="meta-row"><span class="meta-label">BANK A/C:</span><span class="meta-value">${node.accountNumber || 'Multiple Proxy Ledgers'}</span></div>
      <div class="meta-row"><span class="meta-label">VEHICLE LINK:</span><span class="meta-value">${node.vehicleType || node.vehicleNumber || 'Unregistered Movement'}</span></div>
      <div class="meta-row"><span class="meta-label">GEO-LOCATION:</span><span class="meta-value">${node.locationName || 'Navi Mumbai - Pune Hawala Corridor'}</span></div>
    </div>

    <div class="section-title">II. Threat Vector & Risk Index</div>
    <div class="risk-bar"><div class="risk-fill" style="width:${node.riskScore}%;background:${riskColorHex};"></div></div>
    <div style="font-size:12px;color:${riskColorHex};font-weight:bold;">Centrality & Threat Metric: ${node.riskScore} / 100 (${risk.label})</div>

    ${coAccused.length > 0 ? `
    <div class="section-title">III. Known Co-Conspirators & Handlers (${coAccused.length})</div>
    <table>
      <thead><tr><th>Name</th><th>Alias</th><th>Role</th><th>Status</th><th>Risk Score</th></tr></thead>
      <tbody>
      ${coAccused.map((c) => `<tr><td><strong>${c.name || c.label}</strong></td><td>${c.alias ? `"${c.alias}"` : '—'}</td><td>${c.role || c.type}</td><td>${c.status || 'Active'}</td><td style="color:${c.riskScore >= 70 ? '#ef4444' : c.riskScore >= 40 ? '#f59e0b' : '#10b981'};font-weight:700;">${c.riskScore}/100</td></tr>`).join('')}
      </tbody>
    </table>` : ''}

    ${transactions.length > 0 ? `
    <div class="section-title">IV. Financial Transactions Log (${transactions.length})</div>
    <table>
      <thead><tr><th>Counterparty / Node</th><th>Flow Direction</th><th>Amount (INR)</th><th>Timestamp</th></tr></thead>
      <tbody>
      ${transactions.map((t) => {
        const isOutgoing = t.source === node.id;
        const otherId = isOutgoing ? t.target : t.source;
        const other = allNodes.find((n) => n.id === otherId);
        return `<tr><td>${other?.name || other?.label || otherId}</td><td>${isOutgoing ? 'OUTGOING →' : '← INCOMING'}</td><td style="color:#f59e0b;font-weight:bold;">₹${t.amount?.toLocaleString('en-IN') || '—'}</td><td>${t.timestamp ? new Date(t.timestamp).toLocaleDateString('en-IN') : '—'}</td></tr>`;
      }).join('')}
      </tbody>
    </table>` : ''}

    ${calls.length > 0 ? `
    <div class="section-title">V. Telecommunication & Call Intercepts (${calls.length})</div>
    <table>
      <thead><tr><th>Connected Line</th><th>Direction</th><th>Duration</th><th>Timestamp</th></tr></thead>
      <tbody>
      ${calls.map((c) => {
        const isCaller = c.source === node.id;
        const otherId = isCaller ? c.target : c.source;
        const other = allNodes.find((n) => n.id === otherId);
        return `<tr><td>${other?.name || other?.label || otherId}</td><td>${isCaller ? 'OUTGOING CALL' : 'INCOMING CALL'}</td><td>${c.duration ? `${Math.floor(c.duration / 60)}m ${c.duration % 60}s` : '—'}</td><td>${c.timestamp ? new Date(c.timestamp).toLocaleDateString('en-IN') : '—'}</td></tr>`;
      }).join('')}
      </tbody>
    </table>` : ''}

    <div class="stamp">
      CONFIDENTIAL CASE FILE // NCRB INTELLIGENCE DIVISION // OPERATION SHADOWLINK<br/>
      Generated On: ${new Date().toLocaleString('en-IN')} // Case Docket: SIH26189-${node.id.toUpperCase()} // Authorized Access Only
    </div>
    </body></html>`);

    printWindow.document.close();
    setTimeout(() => printWindow.print(), 400);
  };

  const risk = getRiskBadge(node.riskScore);
  const coAccused = connectedNodes.filter((n) => n.type === 'Suspect');
  const transactions = sortedEdges.filter((e) => e.type === 'TRANSFERRED_MONEY');
  const calls = sortedEdges.filter((e) => e.type === 'CALLED');

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-cyan-500/30 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl shadow-cyan-500/10"
        onClick={(e) => e.stopPropagation()}
        ref={printRef}
      >
        {/* Dossier Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-900/90 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-xs text-cyan-400 tracking-wider uppercase font-bold">
              NCRB Intelligence Dossier // Case Docket SIH26189
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Suspect Profile Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
            {node.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={node.avatarUrl}
                alt={node.label}
                className="w-20 h-20 rounded-xl border-2 border-cyan-500/60 bg-zinc-950 shadow-md shadow-cyan-500/20"
              />
            ) : (
              <div className="w-20 h-20 rounded-xl border-2 border-cyan-500/40 bg-zinc-950 flex items-center justify-center text-3xl font-bold text-cyan-400">
                {(node.name || node.label)[0]}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold text-slate-100">{node.name || node.label}</h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                  {node.id}
                </span>
              </div>
              {node.alias && (
                <p className="text-sm text-cyan-300/80 italic mt-0.5">
                  Syndicate Moniker: &quot;{node.alias}&quot;
                </p>
              )}
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${risk.bg} ${risk.text}`}>
                  {risk.label}
                </span>
                {node.role && (
                  <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40">
                    ROLE: {node.role.toUpperCase()}
                  </span>
                )}
                {node.status && (
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getStatusBadge(node.status).bg} ${getStatusBadge(node.status).text}`}>
                    {node.status.toUpperCase()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Risk Level Bar */}
          <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/80">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-zinc-400 uppercase tracking-wider font-semibold">
                Network Threat & Centrality Score
              </span>
              <span className={`font-bold text-base ${risk.text}`}>{node.riskScore} / 100</span>
            </div>
            <div className="h-2.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  node.riskScore >= 70 ? 'bg-red-500 shadow-sm shadow-red-500' : node.riskScore >= 40 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${node.riskScore}%` }}
              />
            </div>
          </div>

          {/* Subject Metadata Grid */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              Intelligence Dossier Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Entity Category</span>
                <span className="text-slate-200 font-semibold">{node.type}</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Assigned Syndicate Cluster</span>
                <span className="text-cyan-400 font-semibold">Cluster {node.community ?? 0}</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Direct Telecommunication Line</span>
                <span className="text-slate-200 font-mono">{node.phone || 'Encrypted / Burner Proxy'}</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Registered Financial Account</span>
                <span className="text-slate-200 font-mono">
                  {node.accountNumber ? `${node.accountNumber} (${node.bank || 'Unknown'})` : 'Cash Hawala Channels'}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Motor Asset</span>
                <span className="text-slate-200">{node.vehicleType || node.vehicleNumber || 'Public / Proxy Transit'}</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/60">
                <span className="text-zinc-500 block mb-1">Known Rendezvous Coordinates</span>
                <span className="text-slate-200">{node.locationName || 'Taloja - Pune Operational Belt'}</span>
              </div>
            </div>
          </div>

          {/* Co-conspirators Table */}
          {coAccused.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                Connected Co-Conspirators ({coAccused.length})
              </h3>
              <div className="overflow-x-auto rounded-lg border border-zinc-800">
                <table className="w-full text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-500 uppercase text-[10px]">
                    <tr>
                      <th className="text-left px-3 py-2 font-semibold">Suspect</th>
                      <th className="text-left px-3 py-2 font-semibold">Alias</th>
                      <th className="text-left px-3 py-2 font-semibold">Role</th>
                      <th className="text-right px-3 py-2 font-semibold">Threat Score</th>
                      <th className="text-right px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50 bg-zinc-900/30">
                    {coAccused.map((cn) => (
                      <tr key={cn.id} className="hover:bg-zinc-800/30">
                        <td className="px-3 py-2 text-slate-200 font-medium">{cn.name || cn.label}</td>
                        <td className="px-3 py-2 text-cyan-300/80 italic">{cn.alias ? `"${cn.alias}"` : '—'}</td>
                        <td className="px-3 py-2">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-400">
                            {cn.role || cn.type}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right font-mono font-bold text-amber-400">
                          {cn.riskScore}
                        </td>
                        <td className="px-3 py-2 text-right text-zinc-400">{cn.status || 'Active'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Financial Transactions */}
          {transactions.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Banknote className="w-3.5 h-3.5 text-amber-400" />
                Connected Financial Transfers ({transactions.length})
              </h3>
              <div className="space-y-2">
                {transactions.map((t) => {
                  const isOutgoing = t.source === node.id;
                  const otherId = isOutgoing ? t.target : t.source;
                  const other = allNodes.find((n) => n.id === otherId);
                  return (
                    <div
                      key={t.id}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800/60 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${isOutgoing ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                          {isOutgoing ? 'OUTGOING' : 'INCOMING'}
                        </span>
                        <span className="text-slate-300">{other?.name || other?.label || otherId}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-amber-400 font-bold font-mono">
                          {t.amount ? formatAmount(t.amount) : '—'}
                        </span>
                        <span className="text-zinc-500 text-[11px] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {t.timestamp ? formatTimestamp(t.timestamp) : '—'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Call Records */}
          {calls.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-violet-400" />
                Telecommunication Intercepts ({calls.length})
              </h3>
              <div className="space-y-1.5">
                {calls.map((c) => {
                  const isCaller = c.source === node.id;
                  const otherId = isCaller ? c.target : c.source;
                  const other = allNodes.find((n) => n.id === otherId);
                  return (
                    <div
                      key={c.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/40 border border-zinc-800/40 text-xs"
                    >
                      <span className="text-slate-300">
                        {isCaller ? 'Dialed → ' : 'Received ← '}
                        <strong className="text-violet-300">{other?.name || other?.label || otherId}</strong>
                      </span>
                      <div className="flex items-center gap-3 text-zinc-400 text-[11px]">
                        <span>{c.duration ? formatDuration(c.duration) : '—'}</span>
                        <span>{c.timestamp ? formatTimestamp(c.timestamp) : '—'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between gap-4">
          <div className="text-[10px] font-mono text-zinc-500">
            DOCKET: SIH26189 // CLASSIFIED NCRB RECORD
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/20 text-xs font-bold transition-all shadow-sm shadow-cyan-500/10"
            >
              <Printer className="w-4 h-4" />
              Print Intelligence Brief
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
