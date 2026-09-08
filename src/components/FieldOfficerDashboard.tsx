'use client';

import { useState } from 'react';
import {
  Crosshair,
  AlertTriangle,
  PhoneCall,
  MapPin,
  Car,
  Shield,
  Radio,
  FileText,
  Clock,
  CheckCircle2,
  Navigation,
  UserX,
  ExternalLink,
} from 'lucide-react';
import { networkData } from '@/lib/mockData';
import { NetworkNode } from '@/lib/types';
import DossierModal from './DossierModal';
import { getConnectedEdges } from '@/lib/graphAnalysis';

interface FieldOfficerDashboardProps {
  onSelectNodeForGraph?: (nodeId: string) => void;
}

export default function FieldOfficerDashboard({ onSelectNodeForGraph }: FieldOfficerDashboardProps) {
  const [selectedSuspect, setSelectedSuspect] = useState<NetworkNode | null>(null);
  const [interceptOrderSuccess, setInterceptOrderSuccess] = useState<string | null>(null);

  // High priority arrest targets
  const highPriorityTargets = networkData.nodes
    .filter((n) => n.type === 'Suspect' && (n.riskScore >= 70 || n.status === 'Absconding'))
    .sort((a, b) => b.riskScore - a.riskScore);

  // Active phone lines
  const phoneLines = networkData.nodes.filter((n) => n.type === 'Phone');

  // Hot vehicles
  const hotVehicles = networkData.nodes.filter((n) => n.type === 'Vehicle');

  // Operational locations
  const locations = networkData.nodes.filter((n) => n.type === 'Location');

  const connectedEdgesForModal = selectedSuspect ? getConnectedEdges(networkData, selectedSuspect.id) : [];
  const connectedNodesForModal = selectedSuspect
    ? networkData.nodes.filter((n) => {
        const edge = connectedEdgesForModal.find((e) => e.source === n.id || e.target === n.id);
        return edge && n.id !== selectedSuspect.id;
      })
    : [];

  const handleIssueIntercept = (targetName: string, targetId: string) => {
    setInterceptOrderSuccess(`Priority BOLO & Field Intercept Order broadcasted for ${targetName} [${targetId}]`);
    setTimeout(() => setInterceptOrderSuccess(null), 4000);
  };

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 text-slate-200 p-5 space-y-6">
      {/* Tactical Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-zinc-950 border border-emerald-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg shadow-emerald-500/5">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h1 className="text-xl font-bold text-emerald-400 tracking-wide uppercase flex items-center gap-2">
              <Crosshair className="w-5 h-5" />
              Field Officer Tactical Action Grid
            </h1>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40">
              TACTICAL // AIRTEL & JIO CDR PINGS ACTIVE
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time apprehension leads, hot interception vehicles, wiretapped burner numbers, and geo-rendezvous coordinates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>GROUND TEAMS DEPLOYED: 4 SQUADS</span>
          </div>
        </div>
      </div>

      {/* Broadcast Toast Notification */}
      {interceptOrderSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-xs font-semibold flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{interceptOrderSuccess}</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400">DISPATCHED VIA NCRB RADIO MESH</span>
        </div>
      )}

      {/* Section 1: Immediate Arrest Warrants & Red Notices */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserX className="w-4 h-4 text-rose-400" />
            <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
              Priority Apprehension Targets (Immediate Arrest Leads)
            </h2>
          </div>
          <span className="text-xs font-mono text-rose-400 font-bold">
            {highPriorityTargets.length} HIGH-PRIORITY WARRANTS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {highPriorityTargets.map((suspect) => {
            const isAbsconding = suspect.status === 'Absconding';

            return (
              <div
                key={suspect.id}
                className={`p-4 rounded-xl border transition-all space-y-3 relative overflow-hidden ${
                  isAbsconding
                    ? 'bg-rose-950/20 border-rose-500/50 shadow-md shadow-rose-500/10'
                    : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {isAbsconding && (
                  <div className="absolute top-0 right-0 bg-rose-500 text-black font-black text-[9px] px-2.5 py-0.5 rounded-bl uppercase tracking-widest animate-pulse">
                    ABSCONDING RED NOTICE
                  </div>
                )}

                <div className="flex items-start gap-3">
                  {suspect.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={suspect.avatarUrl}
                      alt={suspect.label}
                      className="w-12 h-12 rounded-lg border border-cyan-500/40 bg-zinc-950 object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-cyan-400 text-lg flex-shrink-0">
                      {suspect.label[0]}
                    </div>
                  )}

                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-slate-100 truncate">
                        {suspect.name || suspect.label}
                      </span>
                    </div>
                    {suspect.alias && (
                      <p className="text-xs text-cyan-300/90 italic truncate">&quot;{suspect.alias}&quot;</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-[10px] text-zinc-500">{suspect.id}</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300">
                        {suspect.role}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-rose-400">
                        RISK {suspect.riskScore}/100
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tactical Intel Footnote */}
                <div className="text-[11px] text-zinc-400 bg-zinc-950/60 p-2 rounded-lg border border-zinc-800/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Known Transit:</span>
                    <span className="text-slate-300 font-medium">
                      {suspect.id === 's-001'
                        ? 'Underground Hawala Safehouse'
                        : suspect.id === 's-002'
                        ? 'Black Fortuner MH-12-XX-1234'
                        : suspect.id === 's-010'
                        ? 'Evading via Lonavala-Pune Expressway'
                        : 'Navi Mumbai Metro Corridor'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Wiretap Signal:</span>
                    <span className="text-emerald-400 font-mono font-semibold">TOWER PING ACTIVE</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleIssueIntercept(suspect.name || suspect.label, suspect.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 text-rose-300 text-xs font-bold transition-colors"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    <span>Issue Intercept BOLO</span>
                  </button>

                  <button
                    onClick={() => setSelectedSuspect(suspect)}
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold transition-colors"
                    title="View Full Case Dossier"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Two Columns — Active Telecom Lines & Hot Intercept Vehicles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Active Phone Numbers Table */}
        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-violet-400" />
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
                Live Wiretap Lines ({phoneLines.length} Mobile Nodes)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-bold">
              CDR MONITORED
            </span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {phoneLines.map((phone) => {
              // Find registered suspect
              const regEdge = networkData.edges.find(
                (e) => e.target === phone.id && e.type === 'REGISTERED_TO'
              );
              const owner = regEdge
                ? networkData.nodes.find((n) => n.id === regEdge.source)
                : null;

              return (
                <div
                  key={phone.id}
                  className="p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 flex items-center justify-between text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="font-mono font-bold text-violet-300 flex items-center gap-2">
                      <span>{phone.phone || phone.label}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                        {phone.id}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Subscriber:{' '}
                      <strong className="text-slate-200">
                        {owner ? `${owner.name || owner.label} (${owner.role || 'Operative'})` : 'Burner / Unknown'}
                      </strong>
                    </div>
                  </div>

                  <div className="text-right space-y-0.5">
                    <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      LIVE TOWER PING
                    </span>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      Navi Mumbai Tower Sector 4
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hot Intercept Vehicles */}
        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-red-400" />
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
                Vehicle Intercept Alerts (Hot Transit Assets)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-bold">
              TOLL BOLO ACTIVE
            </span>
          </div>

          <div className="space-y-2.5">
            {hotVehicles.map((vehicle) => {
              const regEdge = networkData.edges.find(
                (e) => e.target === vehicle.id && e.type === 'REGISTERED_TO'
              );
              const owner = regEdge
                ? networkData.nodes.find((n) => n.id === regEdge.source)
                : null;

              return (
                <div
                  key={vehicle.id}
                  className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800/90 flex items-center justify-between text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-red-400 text-sm">
                        {vehicle.vehicleNumber || vehicle.label}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-zinc-800 text-slate-300">
                        {vehicle.vehicleType || vehicle.name}
                      </span>
                    </div>
                    <div className="text-zinc-400 text-[11px]">
                      Registered to:{' '}
                      <span className="text-cyan-300 font-semibold">
                        {owner?.name || owner?.label || 'Syndicate Shell'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <button
                      onClick={() =>
                        handleIssueIntercept(vehicle.vehicleNumber || vehicle.label, vehicle.id)
                      }
                      className="px-2.5 py-1 rounded bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 text-red-300 font-bold text-[11px] transition-colors"
                    >
                      Alert Highway Patrol
                    </button>
                    <span className="text-[10px] text-zinc-500 block font-mono mt-1">
                      Last Toll: Khalapur Plaza
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section 3: Last Pinged Rendezvous Locations */}
      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
              Last Pinged Geo-Locations & Raid Coordinates
            </h3>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">
            2 SURVEILLED HUBS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {locations.map((loc) => {
            // Find unique suspects seen at this location
            const seenSuspectIds = Array.from(
              new Set(
                networkData.edges
                  .filter((e) => e.target === loc.id && e.type === 'SEEN_AT')
                  .map((e) => e.source)
              )
            );
            const seenSuspects = seenSuspectIds
              .map((id) => networkData.nodes.find((n) => n.id === id))
              .filter((n): n is NetworkNode => Boolean(n));

            return (
              <div
                key={loc.id}
                className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-emerald-300">{loc.name || loc.label}</h4>
                      <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                        {loc.id}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">{loc.locationName || loc.label}</p>
                  </div>
                  {loc.coordinates && (
                    <span className="font-mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                      {loc.coordinates.lat.toFixed(4)}° N, {loc.coordinates.lng.toFixed(4)}° E
                    </span>
                  )}
                </div>

                <div className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[11px] font-semibold text-zinc-400 block">
                    Suspects Logged on Premises ({seenSuspects.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {seenSuspects.map((s, idx) => (
                      <span
                        key={`${loc.id}-${s.id}-${idx}`}
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-800 text-slate-300 border border-zinc-700"
                      >
                        {s.name || s.label} ({s.role || s.id})
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                    <Navigation className="w-3 h-3" />
                    CORDON RADIUS: 500m ACTIVE
                  </span>
                  <button
                    onClick={() =>
                      alert(`SWAT & Raid Team coordinates sent for ${loc.name || loc.label}. Ready for tactical breach.`)
                    }
                    className="px-3 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold hover:bg-emerald-500/30 transition-colors text-xs"
                  >
                    Initiate Raid Protocol
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dossier Modal when clicked */}
      {selectedSuspect && (
        <DossierModal
          node={selectedSuspect}
          connectedNodes={connectedNodesForModal}
          sortedEdges={connectedEdgesForModal}
          allNodes={networkData.nodes}
          onClose={() => setSelectedSuspect(null)}
        />
      )}
    </div>
  );
}
