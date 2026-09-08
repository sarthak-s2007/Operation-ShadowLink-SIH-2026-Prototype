export type EntityType = 'Suspect' | 'BankAccount' | 'Phone' | 'Vehicle' | 'Location';
export type SuspectStatus = 'Active' | 'Under Surveillance' | 'Absconding' | 'Arrested';
export type SuspectRole = 'Kingpin' | 'Broker' | 'Mule' | 'Operative' | 'Associate';
export type EdgeType = 'CALLED' | 'TRANSFERRED_MONEY' | 'CO_ACCUSED' | 'REGISTERED_TO' | 'SEEN_AT';

export interface NetworkNode {
  id: string;
  label: string;
  type: EntityType;
  name?: string;
  alias?: string;
  riskScore: number; // 0-100
  status?: SuspectStatus;
  role?: SuspectRole;
  phone?: string;
  accountNumber?: string;
  bank?: string;
  vehicleNumber?: string;
  vehicleType?: string;
  locationName?: string;
  coordinates?: { lat: number; lng: number };
  community?: number;
  avatarUrl?: string;
}

export interface NetworkEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeType;
  label: string;
  weight: number;
  timestamp?: string;
  amount?: number;
  duration?: number; // seconds, for calls
  currency?: string;
}

export interface NetworkData {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
}
