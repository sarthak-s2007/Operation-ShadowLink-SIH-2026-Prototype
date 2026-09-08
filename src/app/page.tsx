'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { SlidersHorizontal, ChevronRight } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import Header from '@/components/Header';
import ControlPanel from '@/components/ControlPanel';
import NetworkGraph from '@/components/NetworkGraph';
import IntelDrawer from '@/components/IntelDrawer';
import FieldOfficerDashboard from '@/components/FieldOfficerDashboard';
import ExecutiveDashboard from '@/components/ExecutiveDashboard';
import { networkData } from '@/lib/mockData';
import { NetworkNode } from '@/lib/types';
import { usePersona } from '@/context/PersonaContext';
import {
  detectKingpin,
  detectMuleRings,
  detectCommunities,
  getConnectedEdges,
} from '@/lib/graphAnalysis';

const COMMUNITY_PALETTE = [
  '#06b6d4', // cyan
  '#f59e0b', // amber
  '#10b981', // emerald
  '#8b5cf6', // violet
  '#ef4444', // red
  '#ec4899', // pink
  '#3b82f6', // blue
];

export default function Home() {
  const { persona } = usePersona();
  const graphSectionRef = useRef<HTMLDivElement>(null);

  // Force window scroll to top on initial page mount so the Hero section is immediately visible
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
  }, []);

  // Graph state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [highlightedNodes, setHighlightedNodes] = useState<Set<string>>(new Set());
  const [highlightedEdges, setHighlightedEdges] = useState<Set<string>>(new Set());
  const [communityColors, setCommunityColors] = useState<Map<string, string> | null>(null);
  const [pathSource, setPathSource] = useState<string | null>(null);
  const [pathTarget, setPathTarget] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Suspects list for pathfinder dropdowns
  const suspects = useMemo(
    () => networkData.nodes.filter((n) => n.type === 'Suspect'),
    []
  );

  // Selected node data
  const selectedNode: NetworkNode | null = useMemo(
    () => networkData.nodes.find((n) => n.id === selectedNodeId) || null,
    [selectedNodeId]
  );

  const connectedEdges = useMemo(
    () => (selectedNodeId ? getConnectedEdges(networkData, selectedNodeId) : []),
    [selectedNodeId]
  );

  // ── Handlers ──

  const handleNodeClick = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  const handleDetectKingpin = useCallback(() => {
    setCommunityColors(null);
    setPathSource(null);
    setPathTarget(null);
    const kingpinId = detectKingpin(networkData);
    if (kingpinId) {
      const nodes = new Set<string>([kingpinId]);
      const edges = new Set<string>();
      networkData.edges.forEach((e) => {
        if (e.source === kingpinId || e.target === kingpinId) {
          edges.add(e.id);
          nodes.add(e.source);
          nodes.add(e.target);
        }
      });
      setHighlightedNodes(nodes);
      setHighlightedEdges(edges);
      setSelectedNodeId(kingpinId);
    }
  }, []);

  const handleTraceMuleRing = useCallback(() => {
    setCommunityColors(null);
    setPathSource(null);
    setPathTarget(null);
    const rings = detectMuleRings(networkData);
    const nodes = new Set<string>();
    const edges = new Set<string>();

    if (rings.length > 0) {
      const ring = rings[0];
      ring.forEach((id) => nodes.add(id));

      for (let i = 0; i < ring.length; i++) {
        const src = ring[i];
        const tgt = ring[(i + 1) % ring.length];
        const edge = networkData.edges.find(
          (e) => e.source === src && e.target === tgt && e.type === 'TRANSFERRED_MONEY'
        );
        if (edge) edges.add(edge.id);
      }
    }

    setHighlightedNodes(nodes);
    setHighlightedEdges(edges);
  }, []);

  const handleCommunityPartition = useCallback(() => {
    setHighlightedNodes(new Set());
    setHighlightedEdges(new Set());
    setPathSource(null);
    setPathTarget(null);

    const communities = detectCommunities(networkData);
    const uniqueLabels = new Set<number>();
    communities.forEach((label) => uniqueLabels.add(label));

    const labelToColor = new Map<number, string>();
    let idx = 0;
    uniqueLabels.forEach((label) => {
      labelToColor.set(label, COMMUNITY_PALETTE[idx % COMMUNITY_PALETTE.length]);
      idx++;
    });

    const colorMap = new Map<string, string>();
    communities.forEach((label, nodeId) => {
      colorMap.set(nodeId, labelToColor.get(label) || '#64748b');
    });

    setCommunityColors(colorMap);
  }, []);

  const handleResetHighlights = useCallback(() => {
    setHighlightedNodes(new Set());
    setHighlightedEdges(new Set());
    setCommunityColors(null);
    setSelectedNodeId(null);
    setSearchQuery('');
    setActiveFilter('All');
    setPathSource(null);
    setPathTarget(null);
  }, []);

  const handleTracePath = useCallback((source: string, target: string) => {
    setHighlightedNodes(new Set());
    setHighlightedEdges(new Set());
    setCommunityColors(null);
    setPathSource(source);
    setPathTarget(target);
  }, []);

  const handleScrollToGraph = useCallback(() => {
    graphSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleScrollToHero = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // 1. Render Field Officer View if selected
  if (persona === 'field') {
    return <FieldOfficerDashboard onSelectNodeForGraph={handleNodeClick} />;
  }

  // 2. Render Executive / NCRB Brass View if selected
  if (persona === 'executive') {
    return <ExecutiveDashboard />;
  }

  // 3. Render Cyber Analyst View (Landing Hero + Interactive Cytoscape workspace)
  return (
    <div className="w-full bg-zinc-950 text-slate-200">
      {/* Landing Hero Section */}
      <HeroSection onExploreGraph={handleScrollToGraph} />

      {/* Interactive Graph Workspace */}
      <div
        ref={graphSectionRef}
        id="graph-workspace"
        className="h-[calc(100vh-3.5rem)] min-h-[700px] flex flex-col border-t border-zinc-800 relative"
      >
        {/* Compressed Slim Metric Bar (h-10) with inline badges and Hero link */}
        <Header onScrollToHero={handleScrollToHero} />

        {/* Main 3-panel Layout */}
        <div className="flex flex-1 min-h-0 overflow-hidden relative">
          {/* Left Control Panel Sidebar */}
          <div
            className={`flex-shrink-0 transition-all duration-300 ease-in-out overflow-hidden z-20 ${
              isSidebarCollapsed ? 'w-0' : 'w-72 border-r border-zinc-800'
            }`}
          >
            <div className="w-72 h-full">
              <ControlPanel
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                onDetectKingpin={handleDetectKingpin}
                onTraceMuleRing={handleTraceMuleRing}
                onCommunityPartition={handleCommunityPartition}
                onResetHighlights={handleResetHighlights}
                suspects={suspects}
                onTracePath={handleTracePath}
                onToggleCollapse={() => setIsSidebarCollapsed(true)}
              />
            </div>
          </div>

          {/* Center Cytoscape Canvas Container (Expanded for presentation) */}
          <div className="flex-1 min-h-0 relative overflow-hidden">
            {/* Floating Expand Sidebar Button (Visible when sidebar collapsed) */}
            {isSidebarCollapsed && (
              <button
                onClick={() => setIsSidebarCollapsed(false)}
                className="absolute left-3 top-3 z-30 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/60 text-cyan-400 hover:text-cyan-300 text-xs font-mono font-bold shadow-xl shadow-black/50 backdrop-blur-sm transition-all group cursor-pointer"
                title="Expand Controls Panel (>)"
              >
                <span>&gt;</span>
                <span className="text-[11px] text-zinc-400 group-hover:text-slate-200">CONTROLS</span>
              </button>
            )}

            <NetworkGraph
              data={networkData}
              onNodeClick={handleNodeClick}
              highlightedNodes={highlightedNodes}
              highlightedEdges={highlightedEdges}
              communityColors={communityColors}
              filterType={activeFilter}
              searchQuery={searchQuery}
              pathSource={pathSource}
              pathTarget={pathTarget}
            />
          </div>
        </div>

        {/* Right Intel Drawer (Overlay) */}
        <IntelDrawer
          node={selectedNode}
          connectedEdges={connectedEdges}
          allNodes={networkData.nodes}
          onClose={handleCloseDrawer}
        />

        {/* Background Click to Dismiss Drawer */}
        {selectedNodeId && (
          <div
            className="fixed inset-0 z-40"
            onClick={handleCloseDrawer}
            style={{ pointerEvents: 'auto' }}
          />
        )}
      </div>
    </div>
  );
}
