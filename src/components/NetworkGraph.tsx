'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import type CytoscapeType from 'cytoscape';
import { NetworkData } from '@/lib/types';

interface NetworkGraphProps {
  data: NetworkData;
  onNodeClick: (nodeId: string) => void;
  highlightedNodes: Set<string>;
  highlightedEdges: Set<string>;
  communityColors: Map<string, string> | null;
  filterType: string;
  searchQuery: string;
  pathSource: string | null;
  pathTarget: string | null;
}

const NODE_COLORS: Record<string, string> = {
  Suspect: '#06b6d4',
  BankAccount: '#f59e0b',
  Phone: '#8b5cf6',
  Vehicle: '#ef4444',
  Location: '#10b981',
};

const NODE_SHAPES: Record<string, string> = {
  Suspect: 'ellipse',
  BankAccount: 'rectangle',
  Phone: 'diamond',
  Vehicle: 'triangle',
  Location: 'hexagon',
};

const EDGE_STYLES: Record<string, { color: string; style: string }> = {
  CALLED: { color: '#8b5cf6', style: 'solid' },
  TRANSFERRED_MONEY: { color: '#f59e0b', style: 'solid' },
  CO_ACCUSED: { color: '#ef4444', style: 'dashed' },
  REGISTERED_TO: { color: '#64748b', style: 'dotted' },
  SEEN_AT: { color: '#10b981', style: 'dashed' },
};

export default function NetworkGraph({
  data,
  onNodeClick,
  highlightedNodes,
  highlightedEdges,
  communityColors,
  filterType,
  searchQuery,
  pathSource,
  pathTarget,
}: NetworkGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<CytoscapeType.Core | null>(null);
  const [ready, setReady] = useState(false);

  // Convert data to Cytoscape elements
  const buildElements = useCallback(() => {
    const nodeElements = data.nodes.map((node) => ({
      data: {
        id: node.id,
        label: node.label,
        type: node.type,
        name: node.name || node.label,
        riskScore: node.riskScore,
        role: node.role || '',
        status: node.status || '',
        alias: node.alias || '',
        community: node.community ?? 0,
        avatarUrl: node.avatarUrl || '',
      },
    }));

    const edgeElements = data.edges.map((edge) => ({
      data: {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
        label: edge.type.replace(/_/g, ' '),
        weight: edge.weight,
        amount: edge.amount,
      },
    }));

    return [...nodeElements, ...edgeElements];
  }, [data]);

  // Initialize Cytoscape
  useEffect(() => {
    let mounted = true;

    async function init() {
      if (!containerRef.current) return;

      const cytoscapeLib = (await import('cytoscape')).default;

      if (!mounted || !containerRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const cy = cytoscapeLib({
        container: containerRef.current,
        elements: buildElements(),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        style: [
          // ── Suspect nodes with avatar images ──
          {
            selector: 'node[type = "Suspect"]',
            style: {
              label: 'data(label)',
              'text-valign': 'bottom',
              'text-halign': 'center',
              'font-size': '9px',
              color: '#94a3b8',
              'text-margin-y': 6,
              shape: 'ellipse',
              'background-color': '#0e2a32',
              'background-image': 'data(avatarUrl)',
              'background-fit': 'cover',
              'background-clip': 'node',
              'border-width': 3,
              'border-color': '#06b6d4',
              width: (ele: any) => {
                const risk = ele.data('riskScore') as number;
                return 30 + (risk / 100) * 30;
              },
              height: (ele: any) => {
                const risk = ele.data('riskScore') as number;
                return 30 + (risk / 100) * 30;
              },
              'text-outline-color': '#09090b',
              'text-outline-width': 1.5,
            },
          },
          // ── Non-suspect nodes ──
          {
            selector: 'node[type != "Suspect"]',
            style: {
              label: 'data(label)',
              'text-valign': 'bottom',
              'text-halign': 'center',
              'font-size': '9px',
              color: '#94a3b8',
              'text-margin-y': 6,
              'background-color': (ele: any) => {
                const type = ele.data('type') as string;
                return NODE_COLORS[type] || '#64748b';
              },
              shape: (ele: any) => {
                const type = ele.data('type') as string;
                return NODE_SHAPES[type] || 'ellipse';
              },
              width: (ele: any) => {
                const risk = ele.data('riskScore') as number;
                return 25 + (risk / 100) * 35;
              },
              height: (ele: any) => {
                const risk = ele.data('riskScore') as number;
                return 25 + (risk / 100) * 35;
              },
              'border-width': 2,
              'border-color': '#18181b',
              'text-outline-color': '#09090b',
              'text-outline-width': 1.5,
            },
          },
          // ── Edges ──
          {
            selector: 'edge',
            style: {
              width: (ele: any) => {
                return Math.max(1, (ele.data('weight') as number) * 0.4);
              },
              'line-color': (ele: any) => {
                const type = ele.data('type') as string;
                return EDGE_STYLES[type]?.color || '#404040';
              },
              'line-style': (ele: any) => {
                const type = ele.data('type') as string;
                return EDGE_STYLES[type]?.style || 'solid';
              },
              'target-arrow-color': (ele: any) => {
                const type = ele.data('type') as string;
                return EDGE_STYLES[type]?.color || '#404040';
              },
              'target-arrow-shape': 'triangle',
              'curve-style': 'bezier',
              opacity: 0.6,
              'arrow-scale': 0.8,
            },
          },
          // ── Highlighted ──
          {
            selector: 'node.highlighted',
            style: {
              'border-width': 4,
              'border-color': '#facc15',
              'background-opacity': 1,
              'z-index': 999,
            },
          },
          {
            selector: 'edge.highlighted',
            style: {
              width: 3,
              opacity: 1,
              'line-color': '#facc15',
              'target-arrow-color': '#facc15',
              'z-index': 999,
            },
          },
          // ── Dimmed ──
          {
            selector: 'node.dimmed',
            style: {
              opacity: 0.15,
            },
          },
          {
            selector: 'edge.dimmed',
            style: {
              opacity: 0.08,
            },
          },
          // ── Kingpin glow ──
          {
            selector: 'node.kingpin-glow',
            style: {
              'border-width': 5,
              'border-color': '#ef4444',
              'border-opacity': 1,
              'underlay-color': '#ef4444',
              'underlay-padding': 10,
              'underlay-opacity': 0.6,
              'z-index': 9999,
            },
          },
          // ── Mule glow ──
          {
            selector: 'node.mule-glow',
            style: {
              'border-width': 4,
              'border-color': '#f59e0b',
              'border-opacity': 1,
              'underlay-color': '#f59e0b',
              'underlay-padding': 8,
              'underlay-opacity': 0.5,
              'z-index': 9998,
            },
          },
          // ── Path trace glow ──
          {
            selector: 'node.path-node',
            style: {
              'border-width': 4,
              'border-color': '#22d3ee',
              'border-opacity': 1,
              'underlay-color': '#22d3ee',
              'underlay-padding': 8,
              'underlay-opacity': 0.6,
              'z-index': 9999,
            },
          },
          {
            selector: 'edge.path-edge',
            style: {
              width: 4,
              opacity: 1,
              'line-color': '#22d3ee',
              'target-arrow-color': '#22d3ee',
              'z-index': 9999,
            },
          },
        ] as any,
        layout: {
          name: 'cose',
          animate: false,
          nodeDimensionsIncludeLabels: true,
          idealEdgeLength: () => 120,
          nodeRepulsion: () => 8000,
          gravity: 0.3,
          numIter: 500,
          padding: 40,
        } as CytoscapeType.LayoutOptions,
        minZoom: 0.2,
        maxZoom: 4,
        wheelSensitivity: 0.3,
        userZoomingEnabled: true,
        userPanningEnabled: true,
        boxSelectionEnabled: false,
      });

      cy.on('tap', 'node', (evt) => {
        const nodeId = evt.target.id();
        onNodeClick(nodeId);
      });

      cyRef.current = cy;
      setReady(true);

      // Listen for container resize (e.g. sidebar collapse)
      const ro = new ResizeObserver(() => {
        if (cyRef.current) {
          cyRef.current.resize();
        }
      });
      if (containerRef.current) {
        ro.observe(containerRef.current);
      }

      return () => {
        ro.disconnect();
      };
    }

    init();

    return () => {
      mounted = false;
      if (cyRef.current) {
        cyRef.current.destroy();
        cyRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update highlights + glow classes
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !ready) return;

    cy.elements().removeClass('highlighted dimmed kingpin-glow mule-glow path-node path-edge');

    const hasHighlights = highlightedNodes.size > 0 || highlightedEdges.size > 0;

    if (hasHighlights) {
      cy.nodes().forEach((node) => {
        if (highlightedNodes.has(node.id())) {
          node.addClass('highlighted');
          // Apply role-based glow
          const role = node.data('role') as string;
          if (role === 'Kingpin') node.addClass('kingpin-glow');
          if (role === 'Mule') node.addClass('mule-glow');
        } else {
          node.addClass('dimmed');
        }
      });
      cy.edges().forEach((edge) => {
        if (highlightedEdges.has(edge.id())) {
          edge.addClass('highlighted');
        } else {
          edge.addClass('dimmed');
        }
      });
    }
  }, [highlightedNodes, highlightedEdges, ready]);

  // Dijkstra pathfinding
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !ready) return;

    // Clear previous path classes
    cy.elements().removeClass('path-node path-edge dimmed');

    if (!pathSource || !pathTarget || pathSource === pathTarget) return;

    const srcNode = cy.getElementById(pathSource);
    const tgtNode = cy.getElementById(pathTarget);
    if (srcNode.empty() || tgtNode.empty()) return;

    try {
      const dijkstra = cy.elements().dijkstra({
        root: srcNode,
        weight: () => 1,
        directed: false,
      });

      const pathToTarget = dijkstra.pathTo(tgtNode);

      if (pathToTarget.empty()) return;

      // Dim everything first
      cy.elements().addClass('dimmed');

      // Highlight the path
      pathToTarget.forEach((ele) => {
        ele.removeClass('dimmed');
        if (ele.group() === 'nodes') {
          ele.addClass('path-node');
        } else {
          ele.addClass('path-edge');
        }
      });
    } catch {
      // No path exists
    }
  }, [pathSource, pathTarget, ready]);

  // Apply community colors
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !ready) return;

    if (communityColors) {
      cy.nodes().forEach((node) => {
        const color = communityColors.get(node.id());
        if (color) {
          node.style('border-color', color);
          node.style('border-width', 3);
          if (node.data('type') !== 'Suspect') {
            node.style('background-color', color);
          }
        }
      });
    } else {
      // Reset to type-based colors
      cy.nodes().forEach((node) => {
        const type = node.data('type') as string;
        if (type === 'Suspect') {
          node.style('border-color', '#06b6d4');
          node.style('border-width', 3);
        } else {
          node.style('background-color', NODE_COLORS[type] || '#64748b');
          node.style('border-color', '#18181b');
          node.style('border-width', 2);
        }
      });
    }
  }, [communityColors, ready]);

  // Apply filter and search dimming
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !ready) return;
    if (highlightedNodes.size > 0) return;
    if (pathSource && pathTarget) return;

    cy.elements().removeClass('dimmed');

    const hasFilter = filterType !== 'All';
    const hasSearch = searchQuery.trim().length > 0;

    if (!hasFilter && !hasSearch) return;

    const q = searchQuery.toLowerCase().trim();

    cy.nodes().forEach((node) => {
      const nodeType = node.data('type') as string;
      const label = (node.data('label') as string || '').toLowerCase();
      const name = (node.data('name') as string || '').toLowerCase();
      const alias = (node.data('alias') as string || '').toLowerCase();

      const matchesFilter = !hasFilter || nodeType === filterType;
      const matchesSearch = !hasSearch || label.includes(q) || name.includes(q) || alias.includes(q);

      if (!matchesFilter || !matchesSearch) {
        node.addClass('dimmed');
      }
    });

    cy.edges().forEach((edge) => {
      const src = edge.source();
      const tgt = edge.target();
      if (src.hasClass('dimmed') && tgt.hasClass('dimmed')) {
        edge.addClass('dimmed');
      }
    });
  }, [filterType, searchQuery, highlightedNodes, pathSource, pathTarget, ready]);

  const handleZoomIn = () => cyRef.current?.zoom(cyRef.current.zoom() * 1.3);
  const handleZoomOut = () => cyRef.current?.zoom(cyRef.current.zoom() / 1.3);
  const handleFit = () => cyRef.current?.fit(undefined, 40);

  return (
    <div
      className="relative w-full h-full min-h-[60vh] lg:min-h-0 bg-zinc-950 overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(rgba(6, 182, 212, 0.12) 1px, transparent 0)',
        backgroundSize: '20px 20px',
        touchAction: 'none',
      }}
    >
      <div ref={containerRef} className="w-full h-full min-h-[60vh] lg:min-h-0" />

      {/* Zoom toolbar */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
        <button
          onClick={handleZoomIn}
          className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
          title="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
          title="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleFit}
          className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
          title="Fit to screen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Watermark */}
      <div className="absolute top-3 left-3 text-[10px] font-mono text-zinc-700 select-none pointer-events-none">
        NCRB INTEL // CLASSIFIED // OPERATION SHADOWLINK
      </div>
    </div>
  );
}
