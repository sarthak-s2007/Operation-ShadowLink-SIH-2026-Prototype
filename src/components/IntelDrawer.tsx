'use client';

import { useState } from 'react';
import { X, Phone, Banknote, Car, MapPin, User, FileText, Activity, Shield } from 'lucide-react';
import { NetworkNode, NetworkEdge } from '@/lib/types';

interface IntelDrawerProps {
  node: NetworkNode | null;
  connectedEdges: NetworkEdge[];
  allNodes: NetworkNode[];
  onClose: () => void;
}

function formatAmount(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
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

function getTypeIcon(type: string) {
  switch (type) {
    case 'Suspect': return <User className="w-4 h-4" />;
    case 'BankAccount': return <Banknote className="w-4 h-4" />;
    case 'Phone': return <Phone className="w-4 h-4" />;
    case 'Vehicle': return <Car className="w-4 h-4" />;
    case 'Location': return <MapPin className="w-4 h-4" />;
    default: return <Activity className="w-4 h-4" />;
  }
}

function getTypeColor(type: string): string {
  switch (type) {
    case 'Suspect': return 'text-cyan-400';
    case 'BankAccount': return 'text-amber-400';
    case 'Phone': return 'text-violet-400';
    case 'Vehicle': return 'text-red-400';
    case 'Location': return 'text-emerald-400';
    default: return 'text-zinc-400';
  }
}

function getAvatarColor(type: string): string {
  switch (type) {
    case 'Suspect': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
    case 'BankAccount': return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
    case 'Phone': return 'bg-violet-500/20 text-violet-400 border-violet-500/40';
    case 'Vehicle': return 'bg-red-500/20 text-red-400 border-red-500/40';
    case 'Location': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
    default: return 'bg-zinc-700 text-zinc-300 border-zinc-600';
  }
}

function getRiskColor(score: number): string {
  if (score >= 70) return 'bg-red-500';
  if (score >= 40) return 'bg-amber-500';
  return 'bg-emerald-500';
}

function getRiskBadge(score: number): { bg: string; text: string; label: string } {
  if (score >= 70) return { bg: 'bg-red-500/20', text: 'text-red-400', label: 'HIGH RISK' };
  if (score >= 40) return { bg: 'bg-amber-500/20', text: 'text-amber-400', label: 'MEDIUM RISK' };
  return { bg: 'bg-emerald-500/20', text: 'text-emerald-400', label: 'LOW RISK' };
}

function getStatusBadge(status: string): { bg: string; text: string } {
  switch (status) {
    case 'Active': return { bg: 'bg-emerald-500/20', text: 'text-emerald-400' };
    case 'Under Surveillance': return { bg: 'bg-amber-500/20', text: 'text-amber-400' };
    case 'Absconding': return { bg: 'bg-red-500/20', text: 'text-red-400' };
    case 'Arrested': return { bg: 'bg-zinc-700', text: 'text-zinc-400' };
    default: return { bg: 'bg-zinc-700', text: 'text-zinc-400' };
  }
}

import DossierModal from './DossierModal';


export default function IntelDrawer({ node, connectedEdges, allNodes, onClose }: IntelDrawerProps) {
  const [showDossier, setShowDossier] = useState(false);
  const isOpen = node !== null;

  // Get connected node details
  const connectedNodeIds = new Set<string>();
  connectedEdges.forEach((e) => {
    if (e.source !== node?.id) connectedNodeIds.add(e.source);
    if (e.target !== node?.id) connectedNodeIds.add(e.target);
  });
  const connectedNodes = allNodes.filter((n) => connectedNodeIds.has(n.id));

  // Sort edges by timestamp (most recent first)
  const sortedEdges = [...connectedEdges]
    .filter((e) => e.timestamp)
    .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime());

  const risk = node ? getRiskBadge(node.riskScore) : null;

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 max-w-full bg-zinc-950 border-l border-zinc-800 shadow-2xl shadow-black/50 z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        {node && (
          <>
            {/* Header with avatar */}
            <div className="flex items-start justify-between p-4 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                {node.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={node.avatarUrl} alt={node.label} className="w-12 h-12 rounded-full border-2 border-cyan-500 bg-zinc-900" />
                ) : (
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-bold ${getAvatarColor(node.type)}`}>
                    {(node.name || node.label)[0]}
                  </div>
                )}
                <div>
                  <h2 className="text-lg font-bold text-slate-100">{node.name || node.label}</h2>
                  {node.alias && (
                    <p className="text-sm text-zinc-400 italic">&quot;{node.alias}&quot;</p>
                  )}
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${getAvatarColor(node.type)}`}>
                    {node.type}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Risk meter */}
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">
                  Risk Assessment
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${getRiskColor(node.riskScore)}`}
                      style={{ width: `${node.riskScore}%` }}
                    />
                  </div>
                  <span className="text-lg font-bold text-slate-200">{node.riskScore}</span>
                </div>
                {risk && (
                  <span className={`inline-block mt-2 px-2.5 py-1 rounded text-[10px] font-bold tracking-wider ${risk.bg} ${risk.text}`}>
                    {risk.label}
                  </span>
                )}
              </div>

              {/* Status & Role */}
              {(node.status || node.role) && (
                <div className="flex flex-wrap gap-2">
                  {node.status && (
                    <span className={`px-2.5 py-1 rounded text-xs font-semibold ${getStatusBadge(node.status).bg} ${getStatusBadge(node.status).text}`}>
                      {node.status}
                    </span>
                  )}
                  {node.role && (
                    <span className="px-2.5 py-1 rounded text-xs font-semibold bg-blue-500/20 text-blue-400">
                      {node.role}
                    </span>
                  )}
                </div>
              )}

              {/* Additional details */}
              {node.phone && (
                <div className="text-sm text-zinc-400">
                  <span className="text-zinc-600">Phone: </span>{node.phone}
                </div>
              )}
              {node.accountNumber && (
                <div className="text-sm text-zinc-400">
                  <span className="text-zinc-600">Account: </span>{node.accountNumber}
                  {node.bank && <span className="text-zinc-600"> ({node.bank})</span>}
                </div>
              )}
              {node.vehicleType && (
                <div className="text-sm text-zinc-400">
                  <span className="text-zinc-600">Vehicle: </span>{node.vehicleType}
                </div>
              )}
              {node.locationName && (
                <div className="text-sm text-zinc-400">
                  <span className="text-zinc-600">Location: </span>{node.locationName}
                </div>
              )}

              <div className="border-t border-zinc-800" />

              {/* Connected Entities */}
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Shield className="w-3 h-3" />
                  Connected Entities ({connectedNodes.length})
                </label>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {connectedNodes.map((cn) => (
                    <div key={cn.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800/50 text-sm">
                      <span className={getTypeColor(cn.type)}>{getTypeIcon(cn.type)}</span>
                      <span className="text-zinc-300 truncate">{cn.name || cn.label}</span>
                      <span className="text-zinc-600 text-xs ml-auto">{cn.type}</span>
                    </div>
                  ))}
                  {connectedNodes.length === 0 && (
                    <p className="text-zinc-600 text-sm italic">No connected entities</p>
                  )}
                </div>
              </div>

              <div className="border-t border-zinc-800" />

              {/* Recent Activity Timeline */}
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Activity className="w-3 h-3" />
                  Recent Activity ({sortedEdges.length})
                </label>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {sortedEdges.slice(0, 15).map((edge) => {
                    const otherNodeId = edge.source === node.id ? edge.target : edge.source;
                    const otherNode = allNodes.find((n) => n.id === otherNodeId);
                    return (
                      <div key={edge.id} className="px-3 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800/50">
                        <div className="flex items-center gap-2 text-sm">
                          {edge.type === 'CALLED' && <Phone className="w-3 h-3 text-violet-400" />}
                          {edge.type === 'TRANSFERRED_MONEY' && <Banknote className="w-3 h-3 text-amber-400" />}
                          {edge.type === 'CO_ACCUSED' && <User className="w-3 h-3 text-red-400" />}
                          {edge.type === 'REGISTERED_TO' && <FileText className="w-3 h-3 text-blue-400" />}
                          {edge.type === 'SEEN_AT' && <MapPin className="w-3 h-3 text-emerald-400" />}
                          <span className="text-zinc-300 font-medium">{edge.type.replace(/_/g, ' ')}</span>
                          <span className="text-zinc-500 text-xs">→</span>
                          <span className="text-zinc-400 truncate text-xs">{otherNode?.name || otherNode?.label || otherNodeId}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-zinc-600">
                          {edge.timestamp && <span>{formatTimestamp(edge.timestamp)}</span>}
                          {edge.duration != null && <span>Duration: {formatDuration(edge.duration)}</span>}
                          {edge.amount != null && (
                            <span className="text-amber-500 font-semibold">{formatAmount(edge.amount)}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {sortedEdges.length === 0 && (
                    <p className="text-zinc-600 text-sm italic">No recorded activity</p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer action */}
            <div className="p-4 border-t border-zinc-800">
              <button
                onClick={() => setShowDossier(true)}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all duration-200 text-sm font-semibold"
              >
                <FileText className="w-4 h-4" />
                Generate Case Dossier
              </button>
            </div>
          </>
        )}
      </div>

      {/* Dossier Modal */}
      {showDossier && node && (
        <DossierModal
          node={node}
          connectedNodes={connectedNodes}
          sortedEdges={sortedEdges}
          allNodes={allNodes}
          onClose={() => setShowDossier(false)}
        />
      )}
    </>
  );
}
