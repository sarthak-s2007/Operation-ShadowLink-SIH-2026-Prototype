'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Filter,
  Shield,
  User,
  Banknote,
  Phone,
  Car,
  MapPin,
  ExternalLink,
  Eye,
  AlertTriangle,
  FileText,
  Activity,
  ArrowUpDown,
  Download,
} from 'lucide-react';
import { networkData } from '@/lib/mockData';
import { NetworkNode, EntityType, SuspectRole, SuspectStatus } from '@/lib/types';
import { getConnectedEdges } from '@/lib/graphAnalysis';
import DossierModal from '@/components/DossierModal';

export default function RecordsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'riskDesc' | 'riskAsc' | 'name' | 'connections'>('riskDesc');
  const [activeDossierNode, setActiveDossierNode] = useState<NetworkNode | null>(null);

  // Precompute connection counts
  const connectionCounts = useMemo(() => {
    const counts = new Map<string, number>();
    networkData.nodes.forEach((n) => {
      counts.set(n.id, getConnectedEdges(networkData, n.id).length);
    });
    return counts;
  }, []);

  // Filter and sort entities
  const filteredEntities = useMemo(() => {
    return networkData.nodes
      .filter((node) => {
        // Type filter
        if (selectedType !== 'All' && node.type !== selectedType) return false;

        // Role filter (for suspects)
        if (selectedRole !== 'All' && node.role !== selectedRole) return false;

        // Status filter
        if (selectedStatus !== 'All' && node.status !== selectedStatus) return false;

        // Risk filter
        if (selectedRiskFilter === 'high' && node.riskScore < 70) return false;
        if (selectedRiskFilter === 'medium' && (node.riskScore < 40 || node.riskScore >= 70)) return false;
        if (selectedRiskFilter === 'low' && node.riskScore >= 40) return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const name = (node.name || '').toLowerCase();
          const label = (node.label || '').toLowerCase();
          const alias = (node.alias || '').toLowerCase();
          const id = (node.id || '').toLowerCase();
          const phone = (node.phone || '').toLowerCase();
          const account = (node.accountNumber || '').toLowerCase();
          const vehicle = (node.vehicleNumber || '').toLowerCase();
          const location = (node.locationName || '').toLowerCase();

          return (
            name.includes(q) ||
            label.includes(q) ||
            alias.includes(q) ||
            id.includes(q) ||
            phone.includes(q) ||
            account.includes(q) ||
            vehicle.includes(q) ||
            location.includes(q)
          );
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'riskDesc') return b.riskScore - a.riskScore;
        if (sortBy === 'riskAsc') return a.riskScore - b.riskScore;
        if (sortBy === 'name') return (a.name || a.label).localeCompare(b.name || b.label);
        if (sortBy === 'connections') {
          return (connectionCounts.get(b.id) || 0) - (connectionCounts.get(a.id) || 0);
        }
        return 0;
      });
  }, [searchQuery, selectedType, selectedRole, selectedStatus, selectedRiskFilter, sortBy, connectionCounts]);

  // Key stats
  const totalCount = networkData.nodes.length;
  const suspectsCount = networkData.nodes.filter((n) => n.type === 'Suspect').length;
  const highRiskCount = networkData.nodes.filter((n) => n.riskScore >= 70).length;
  const abscondingCount = networkData.nodes.filter((n) => n.status === 'Absconding').length;

  const connectedEdgesForDossier = useMemo(() => {
    return activeDossierNode ? getConnectedEdges(networkData, activeDossierNode.id) : [];
  }, [activeDossierNode]);

  const connectedNodesForDossier = useMemo(() => {
    if (!activeDossierNode) return [];
    const connectedIds = new Set<string>();
    connectedEdgesForDossier.forEach((e) => {
      if (e.source !== activeDossierNode.id) connectedIds.add(e.source);
      if (e.target !== activeDossierNode.id) connectedIds.add(e.target);
    });
    return networkData.nodes.filter((n) => connectedIds.has(n.id));
  }, [activeDossierNode, connectedEdgesForDossier]);

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 text-slate-200 p-6 space-y-6">
      {/* Header & Metrics Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
              Suspect & Entity Registry
            </h1>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold">
              NCRB DOCKET #26189
            </span>
          </div>
          <p className="text-zinc-400 text-sm mt-1">
            Master database of syndicate hierarchy, front entities, financial vehicles, and tracked personas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Graph Canvas</span>
          </Link>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Total Entities</div>
            <div className="text-2xl font-bold text-slate-100 mt-1">{totalCount}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Across 5 Entity Types</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <User className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Active Suspects</div>
            <div className="text-2xl font-bold text-cyan-400 mt-1">{suspectsCount}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Organized Ring Members</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">High Risk / Critical</div>
            <div className="text-2xl font-bold text-rose-400 mt-1">{highRiskCount}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Threat Score &ge; 70</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Absconding / Red Notice</div>
            <div className="text-2xl font-bold text-amber-400 mt-1">{abscondingCount}</div>
            <div className="text-[11px] text-zinc-400 mt-0.5">Farhan Qureshi (Mule)</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Activity className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by suspect name, moniker, account number, phone, vehicle, or ID..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-colors"
            />
          </div>

          {/* Quick Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-500 uppercase whitespace-nowrap">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 cursor-pointer"
            >
              <option value="riskDesc">Threat Score (High to Low)</option>
              <option value="riskAsc">Threat Score (Low to High)</option>
              <option value="connections">Most Connected First</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Filter Chips & Selectors */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/60 text-xs">
          {/* Entity Type Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'All', label: 'All Entities' },
              { id: 'Suspect', label: 'Suspects' },
              { id: 'BankAccount', label: 'Bank Accounts' },
              { id: 'Phone', label: 'Phones' },
              { id: 'Vehicle', label: 'Vehicles' },
              { id: 'Location', label: 'Locations' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`px-3 py-1 rounded-md font-medium transition-all ${
                  selectedType === tab.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                    : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Secondary Selectors (Role & Status) */}
          <div className="flex items-center gap-2">
            {selectedType === 'Suspect' || selectedType === 'All' ? (
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-md px-2.5 py-1 text-xs text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="All">All Roles</option>
                <option value="Kingpin">Kingpin</option>
                <option value="Broker">Broker</option>
                <option value="Mule">Mule</option>
                <option value="Operative">Operative</option>
                <option value="Associate">Associate</option>
              </select>
            ) : null}

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-md px-2.5 py-1 text-xs text-zinc-300 focus:outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Under Surveillance">Under Surveillance</option>
              <option value="Absconding">Absconding</option>
              <option value="Arrested">Arrested</option>
            </select>

            <select
              value={selectedRiskFilter}
              onChange={(e) => setSelectedRiskFilter(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-md px-2.5 py-1 text-xs text-zinc-300 focus:outline-none cursor-pointer"
            >
              <option value="All">All Risk Levels</option>
              <option value="high">Critical (&ge; 70)</option>
              <option value="medium">Medium (40-69)</option>
              <option value="low">Low (&lt; 40)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-900/90 border-b border-zinc-800 text-zinc-400 uppercase text-[10px] tracking-wider font-mono">
              <tr>
                <th className="px-4 py-3 font-semibold">Mugshot / Node</th>
                <th className="px-4 py-3 font-semibold">Full Name & Alias</th>
                <th className="px-4 py-3 font-semibold">Entity / Role</th>
                <th className="px-4 py-3 font-semibold">Threat Score</th>
                <th className="px-4 py-3 font-semibold">Legal Status</th>
                <th className="px-4 py-3 font-semibold">Direct Links</th>
                <th className="px-4 py-3 text-right font-semibold">Forensic Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-sans">
              {filteredEntities.map((entity) => {
                const connections = connectionCounts.get(entity.id) || 0;
                const isSuspect = entity.type === 'Suspect';

                return (
                  <tr
                    key={entity.id}
                    onClick={() => setActiveDossierNode(entity)}
                    className="hover:bg-zinc-800/40 transition-colors cursor-pointer group"
                  >
                    {/* Mugshot / Avatar */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {entity.avatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={entity.avatarUrl}
                            alt={entity.label}
                            className="w-10 h-10 rounded-lg border border-cyan-500/40 bg-zinc-950 object-cover group-hover:border-cyan-400 transition-colors"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 group-hover:border-zinc-700">
                            {entity.type === 'BankAccount' && <Banknote className="w-5 h-5 text-amber-400" />}
                            {entity.type === 'Phone' && <Phone className="w-5 h-5 text-violet-400" />}
                            {entity.type === 'Vehicle' && <Car className="w-5 h-5 text-red-400" />}
                            {entity.type === 'Location' && <MapPin className="w-5 h-5 text-emerald-400" />}
                            {entity.type === 'Suspect' && <User className="w-5 h-5 text-cyan-400" />}
                          </div>
                        )}
                        <div>
                          <span className="font-mono text-zinc-500 text-[10px] block">
                            {entity.id}
                          </span>
                          <span className="font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                            {entity.label}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Name & Alias */}
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-slate-200">
                          {entity.name || entity.label}
                        </div>
                        {entity.alias ? (
                          <div className="text-cyan-300/80 italic text-[11px]">
                            &quot;{entity.alias}&quot;
                          </div>
                        ) : (
                          <div className="text-zinc-500 text-[11px]">
                            {entity.phone || entity.accountNumber || entity.vehicleNumber || entity.locationName || '—'}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Entity / Role */}
                    <td className="px-4 py-3">
                      {isSuspect ? (
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase ${
                            entity.role === 'Kingpin'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm shadow-rose-500/20'
                              : entity.role === 'Broker'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : entity.role === 'Mule'
                              ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                              : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          }`}
                        >
                          {entity.role || 'Operative'}
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-800/80 text-zinc-400 border border-zinc-700/60 uppercase">
                          {entity.type}
                        </span>
                      )}
                    </td>

                    {/* Risk Score */}
                    <td className="px-4 py-3">
                      <div className="w-36">
                        <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                          <span
                            className={`font-bold ${
                              entity.riskScore >= 70
                                ? 'text-rose-400'
                                : entity.riskScore >= 40
                                ? 'text-amber-400'
                                : 'text-emerald-400'
                            }`}
                          >
                            {entity.riskScore}/100
                          </span>
                          <span className="text-[10px] text-zinc-500">
                            {entity.riskScore >= 70 ? 'CRITICAL' : entity.riskScore >= 40 ? 'ELEVATED' : 'LOW'}
                          </span>
                        </div>
                        <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              entity.riskScore >= 70
                                ? 'bg-rose-500'
                                : entity.riskScore >= 40
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${entity.riskScore}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Legal Status */}
                    <td className="px-4 py-3">
                      {entity.status ? (
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            entity.status === 'Active'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : entity.status === 'Under Surveillance'
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              : entity.status === 'Absconding'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                              : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                          }`}
                        >
                          {entity.status}
                        </span>
                      ) : (
                        <span className="text-zinc-600 text-[11px] font-mono">TRACKED</span>
                      )}
                    </td>

                    {/* Direct Links */}
                    <td className="px-4 py-3 font-mono text-zinc-400">
                      <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-cyan-400 font-bold">
                        {connections}
                      </span>
                      <span className="text-zinc-600 text-[10px] ml-1.5">edges</span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveDossierNode(entity);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 font-semibold text-xs transition-all shadow-sm shadow-cyan-500/10"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Dossier</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredEntities.length === 0 && (
          <div className="p-12 text-center text-zinc-500 space-y-2">
            <Search className="w-8 h-8 mx-auto text-zinc-600" />
            <div className="text-sm font-semibold text-zinc-400">No matching entities located</div>
            <p className="text-xs">Adjust search parameters or clear filters to view registered entities.</p>
          </div>
        )}

        {/* Footer info bar */}
        <div className="px-4 py-3 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500 font-mono">
          <span>Displaying {filteredEntities.length} of {totalCount} records</span>
          <span>CLASSIFIED RECORD SYSTEM // AUTH LEVEL 4</span>
        </div>
      </div>

      {/* Render Dossier Modal when active */}
      {activeDossierNode && (
        <DossierModal
          node={activeDossierNode}
          connectedNodes={connectedNodesForDossier}
          sortedEdges={connectedEdgesForDossier}
          allNodes={networkData.nodes}
          onClose={() => setActiveDossierNode(null)}
        />
      )}
    </div>
  );
}
