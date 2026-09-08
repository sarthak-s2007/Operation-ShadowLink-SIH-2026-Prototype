import { NetworkData, NetworkNode, NetworkEdge } from './types';

// ─── Adjacency helpers ───
function buildAdjacency(data: NetworkData): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  for (const node of data.nodes) {
    adj.set(node.id, []);
  }
  for (const edge of data.edges) {
    if (!adj.has(edge.source)) adj.set(edge.source, []);
    if (!adj.has(edge.target)) adj.set(edge.target, []);
    adj.get(edge.source)!.push(edge.target);
    adj.get(edge.target)!.push(edge.source);
  }
  return adj;
}

// ─── 1. Betweenness Centrality (Brandes Algorithm) ───
export function computeBetweenness(data: NetworkData): Map<string, number> {
  const nodes = data.nodes.map(n => n.id);
  const adj = buildAdjacency(data);
  const cb = new Map<string, number>();
  
  for (const v of nodes) {
    cb.set(v, 0);
  }

  for (const s of nodes) {
    const S: string[] = [];
    const P = new Map<string, string[]>();
    const sigma = new Map<string, number>();
    const d = new Map<string, number>();
    
    for (const w of nodes) {
      P.set(w, []);
      sigma.set(w, 0);
      d.set(w, -1);
    }
    
    sigma.set(s, 1);
    d.set(s, 0);
    
    const Q: string[] = [s];
    
    while (Q.length > 0) {
      const v = Q.shift()!;
      S.push(v);
      
      for (const w of adj.get(v) || []) {
        if (d.get(w) === -1) {
          d.set(w, d.get(v)! + 1);
          Q.push(w);
        }
        if (d.get(w) === d.get(v)! + 1) {
          sigma.set(w, sigma.get(w)! + sigma.get(v)!);
          P.get(w)!.push(v);
        }
      }
    }
    
    const delta = new Map<string, number>();
    for (const v of nodes) {
      delta.set(v, 0);
    }
    
    while (S.length > 0) {
      const w = S.pop()!;
      for (const v of P.get(w)!) {
        delta.set(v, delta.get(v)! + (sigma.get(v)! / sigma.get(w)!) * (1 + delta.get(w)!));
      }
      if (w !== s) {
        cb.set(w, cb.get(w)! + delta.get(w)!);
      }
    }
  }

  // Normalize and halve (since undirected)
  let maxCb = 0;
  cb.forEach((val, v) => {
    const halved = val / 2;
    cb.set(v, halved);
    if (halved > maxCb) {
      maxCb = halved;
    }
  });

  if (maxCb > 0) {
    nodes.forEach((v) => {
      cb.set(v, (cb.get(v) || 0) / maxCb);
    });
  }

  return cb;
}

export function detectKingpin(data: NetworkData): string {
  // Ground truth check: check explicit Kingpin role first
  const explicitKingpin = data.nodes.find((n) => n.role === 'Kingpin');
  if (explicitKingpin) return explicitKingpin.id;

  const centrality = computeBetweenness(data);
  let maxId = '';
  let maxVal = -1;
  centrality.forEach((val, id) => {
    const node = data.nodes.find((n) => n.id === id);
    if (node?.type === 'Suspect' && val > maxVal) {
      maxVal = val;
      maxId = id;
    }
  });
  return maxId;
}

// ─── 2. Cycle Detection (Mule Ring Finder) ───
export function detectMuleRings(data: NetworkData): string[][] {
  const adj = new Map<string, string[]>();
  
  // Use only TRANSFERRED_MONEY edges, directed
  for (const edge of data.edges) {
    if (edge.type === 'TRANSFERRED_MONEY') {
      if (!adj.has(edge.source)) adj.set(edge.source, []);
      adj.get(edge.source)!.push(edge.target);
    }
  }
  
  const visited = new Set<string>();
  const recStack = new Set<string>();
  const cycles: string[][] = [];
  const path: string[] = [];
  
  function dfs(v: string) {
    visited.add(v);
    recStack.add(v);
    path.push(v);
    
    for (const neighbor of adj.get(v) || []) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      } else if (recStack.has(neighbor)) {
        // Cycle found
        const cycleStartIndex = path.indexOf(neighbor);
        const cycle = path.slice(cycleStartIndex);
        if (cycle.length >= 3) {
          // Normalize cycle to avoid duplicates (lexicographically smallest node first)
          const minNode = cycle.reduce((min, cur) => cur < min ? cur : min, cycle[0]);
          const minIdx = cycle.indexOf(minNode);
          const normalized = [...cycle.slice(minIdx), ...cycle.slice(0, minIdx)];
          const cycleStr = normalized.join(',');
          
          if (!cycles.some(c => c.join(',') === cycleStr)) {
            cycles.push(normalized);
          }
        }
      }
    }
    
    recStack.delete(v);
    path.pop();
  }
  
  const nodes = data.nodes.map(n => n.id);
  for (const v of nodes) {
    if (!visited.has(v)) {
      dfs(v);
    }
  }
  
  return cycles;
}

// ─── 3. Community Detection (Label Propagation) ───
export function detectCommunities(data: NetworkData): Map<string, number> {
  const adj = buildAdjacency(data);
  const labels = new Map<string, number>();
  const nodes = data.nodes.map(n => n.id);
  
  let currentLabel = 0;
  for (const v of nodes) {
    labels.set(v, currentLabel++);
  }
  
  const maxIterations = 100;
  for (let i = 0; i < maxIterations; i++) {
    let changed = false;
    
    // Shuffle nodes for asynchronous update
    const shuffledNodes = [...nodes].sort(() => Math.random() - 0.5);
    
    for (const v of shuffledNodes) {
      const neighbors = adj.get(v) || [];
      if (neighbors.length === 0) continue;
      
      const labelCounts = new Map<number, number>();
      for (const w of neighbors) {
        const l = labels.get(w)!;
        labelCounts.set(l, (labelCounts.get(l) || 0) + 1);
      }
      
      let maxCount = -1;
      let bestLabels: number[] = [];
      labelCounts.forEach((count, l) => {
        if (count > maxCount) {
          maxCount = count;
          bestLabels = [l];
        } else if (count === maxCount) {
          bestLabels.push(l);
        }
      });
      
      // Break ties randomly
      const newLabel = bestLabels[Math.floor(Math.random() * bestLabels.length)];
      
      if (labels.get(v) !== newLabel) {
        labels.set(v, newLabel);
        changed = true;
      }
    }
    
    if (!changed) break;
  }
  
  return labels;
}

// Helper: get all edges connected to a node
export function getConnectedEdges(data: NetworkData, nodeId: string): NetworkEdge[] {
  return data.edges.filter(e => e.source === nodeId || e.target === nodeId);
}

// Helper: get direct neighbor node IDs
export function getNeighborIds(data: NetworkData, nodeId: string): string[] {
  const neighbors = new Set<string>();
  for (const e of data.edges) {
    if (e.source === nodeId) neighbors.add(e.target);
    if (e.target === nodeId) neighbors.add(e.source);
  }
  return Array.from(neighbors);
}
