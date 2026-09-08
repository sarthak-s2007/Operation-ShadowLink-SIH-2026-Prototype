import { NetworkData, NetworkNode, NetworkEdge } from './types';

// ═══════════════════════════════════════════════════════════════════════
// SYNTHETIC DATA: "The Rajan-Malik Network" — Operation ShadowLink
// ═══════════════════════════════════════════════════════════════════════

const nodes: NetworkNode[] = [
  // ──────────── SUSPECTS (25) ────────────
  // KINGPIN — low degree, high betweenness
  { id: 's-001', label: 'V. Rajan', type: 'Suspect', name: 'Vikram Rajan', alias: 'Cobra', riskScore: 95, status: 'Active', role: 'Kingpin', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=V.%20Rajan' },
  // BROKERS
  { id: 's-002', label: 'A. Malik', type: 'Suspect', name: 'Arjun Malik', alias: 'Handler', riskScore: 88, status: 'Active', role: 'Broker', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=A.%20Malik' },
  { id: 's-003', label: 'P. Deshmukh', type: 'Suspect', name: 'Priya Deshmukh', alias: 'Madam D', riskScore: 85, status: 'Under Surveillance', role: 'Broker', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=P.%20Deshmukh' },
  // KEY OPERATIVES
  { id: 's-004', label: 'R. Patil', type: 'Suspect', name: 'Rajesh Patil', alias: 'Dada', riskScore: 72, status: 'Arrested', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=R.%20Patil' },
  { id: 's-005', label: 'M. Kulkarni', type: 'Suspect', name: 'Meera Kulkarni', alias: 'Silent', riskScore: 65, status: 'Under Surveillance', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=M.%20Kulkarni' },
  // MULES — form circular TRANSFERRED_MONEY ring
  { id: 's-006', label: 'S. Khan', type: 'Suspect', name: 'Sameer Khan', alias: 'Chhota', riskScore: 78, status: 'Active', role: 'Mule', community: 2, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=S.%20Khan' },
  { id: 's-007', label: 'R. Sharma', type: 'Suspect', name: 'Rohit Sharma', alias: 'Batsman', riskScore: 70, status: 'Active', role: 'Mule', community: 2, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=R.%20Sharma' },
  { id: 's-008', label: 'D. Yadav', type: 'Suspect', name: 'Deepak Yadav', alias: 'DY', riskScore: 74, status: 'Active', role: 'Mule', community: 2, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=D.%20Yadav' },
  { id: 's-009', label: 'A. Verma', type: 'Suspect', name: 'Anita Verma', alias: 'Rani', riskScore: 72, status: 'Active', role: 'Mule', community: 2, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=A.%20Verma' },
  { id: 's-010', label: 'F. Qureshi', type: 'Suspect', name: 'Farhan Qureshi', alias: 'Phantom', riskScore: 76, status: 'Absconding', role: 'Mule', community: 2, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=F.%20Qureshi' },
  // OPERATIVES — Arjun's wing
  { id: 's-011', label: 'K. Joshi', type: 'Suspect', name: 'Karan Joshi', alias: 'KJ', riskScore: 55, status: 'Active', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=K.%20Joshi' },
  { id: 's-012', label: 'N. Reddy', type: 'Suspect', name: 'Naveen Reddy', alias: 'Reddy', riskScore: 48, status: 'Active', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=N.%20Reddy' },
  { id: 's-013', label: 'S. Iyer', type: 'Suspect', name: 'Suresh Iyer', alias: 'Pandit', riskScore: 42, status: 'Under Surveillance', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=S.%20Iyer' },
  { id: 's-014', label: 'V. Singh', type: 'Suspect', name: 'Vijay Singh', alias: 'Tiger', riskScore: 60, status: 'Active', role: 'Operative', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=V.%20Singh' },
  { id: 's-015', label: 'A. Nair', type: 'Suspect', name: 'Ajay Nair', alias: 'South', riskScore: 38, status: 'Active', role: 'Associate', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=A.%20Nair' },
  { id: 's-016', label: 'D. Mehta', type: 'Suspect', name: 'Dinesh Mehta', alias: 'Chhotu', riskScore: 52, status: 'Active', role: 'Associate', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=D.%20Mehta' },
  { id: 's-017', label: 'P. Gupta', type: 'Suspect', name: 'Pankaj Gupta', alias: 'Munna', riskScore: 45, status: 'Active', role: 'Associate', community: 0, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=P.%20Gupta' },
  // OPERATIVES — Priya's wing
  { id: 's-018', label: 'R. Chauhan', type: 'Suspect', name: 'Ritu Chauhan', alias: 'RC', riskScore: 58, status: 'Active', role: 'Operative', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=R.%20Chauhan' },
  { id: 's-019', label: 'M. Ansari', type: 'Suspect', name: 'Mohammed Ansari', alias: 'Bhai', riskScore: 62, status: 'Active', role: 'Operative', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=M.%20Ansari' },
  { id: 's-020', label: 'S. Patel', type: 'Suspect', name: 'Sanjay Patel', alias: 'Patel', riskScore: 40, status: 'Active', role: 'Associate', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=S.%20Patel' },
  { id: 's-021', label: 'L. Fernandez', type: 'Suspect', name: 'Liam Fernandez', alias: 'Goa', riskScore: 35, status: 'Active', role: 'Associate', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=L.%20Fernandez' },
  { id: 's-022', label: 'K. Bose', type: 'Suspect', name: 'Kanika Bose', alias: 'Kolkata', riskScore: 50, status: 'Under Surveillance', role: 'Operative', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=K.%20Bose' },
  { id: 's-023', label: 'T. Saxena', type: 'Suspect', name: 'Tarun Saxena', alias: 'Lucknow', riskScore: 44, status: 'Active', role: 'Associate', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=T.%20Saxena' },
  { id: 's-024', label: 'H. Kaur', type: 'Suspect', name: 'Harpreet Kaur', alias: 'HK', riskScore: 30, status: 'Active', role: 'Associate', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=H.%20Kaur' },
  { id: 's-025', label: 'G. Thakur', type: 'Suspect', name: 'Gaurav Thakur', alias: 'GT', riskScore: 33, status: 'Active', role: 'Associate', community: 1, avatarUrl: 'https://api.dicebear.com/7.x/notionists/svg?seed=G.%20Thakur' },

  // ──────────── BANK ACCOUNTS (10) ────────────
  { id: 'b-001', label: 'SBI ****4521', type: 'BankAccount', name: 'SBI Savings A/C', riskScore: 90, accountNumber: 'SBIN00034521', bank: 'State Bank of India', community: 0 },
  { id: 'b-002', label: 'HDFC ****7890', type: 'BankAccount', name: 'HDFC Current A/C', riskScore: 85, accountNumber: 'HDFC00017890', bank: 'HDFC Bank', community: 0 },
  { id: 'b-003', label: 'ICICI ****2345', type: 'BankAccount', name: 'ICICI Savings A/C', riskScore: 75, accountNumber: 'ICIC00022345', bank: 'ICICI Bank', community: 1 },
  { id: 'b-004', label: 'PNB ****6789', type: 'BankAccount', name: 'PNB Current A/C', riskScore: 70, accountNumber: 'PNB000066789', bank: 'Punjab National Bank', community: 2 },
  { id: 'b-005', label: 'Axis ****1122', type: 'BankAccount', name: 'Axis Savings A/C', riskScore: 65, accountNumber: 'AXIS00011122', bank: 'Axis Bank', community: 2 },
  { id: 'b-006', label: 'Kotak ****3344', type: 'BankAccount', name: 'Kotak Current A/C', riskScore: 60, accountNumber: 'KOTK00033344', bank: 'Kotak Mahindra Bank', community: 2 },
  { id: 'b-007', label: 'Yes ****5566', type: 'BankAccount', name: 'Yes Bank Savings A/C', riskScore: 55, accountNumber: 'YESB00055566', bank: 'Yes Bank', community: 1 },
  { id: 'b-008', label: 'BOB ****7788', type: 'BankAccount', name: 'Bank of Baroda A/C', riskScore: 50, accountNumber: 'BOB000077788', bank: 'Bank of Baroda', community: 0 },
  { id: 'b-009', label: 'Canara ****9900', type: 'BankAccount', name: 'Canara Bank A/C', riskScore: 45, accountNumber: 'CNRB00099900', bank: 'Canara Bank', community: 1 },
  { id: 'b-010', label: 'IndusInd ****1234', type: 'BankAccount', name: 'IndusInd Bank A/C', riskScore: 40, accountNumber: 'INDB00001234', bank: 'IndusInd Bank', community: 0 },

  // ──────────── PHONES (8) ────────────
  { id: 'p-001', label: '+91 98204 XXXXX', type: 'Phone', name: 'Phone #1', riskScore: 80, phone: '+91 98204 31567', community: 0 },
  { id: 'p-002', label: '+91 88765 XXXXX', type: 'Phone', name: 'Phone #2', riskScore: 75, phone: '+91 88765 43210', community: 0 },
  { id: 'p-003', label: '+91 77001 XXXXX', type: 'Phone', name: 'Phone #3', riskScore: 70, phone: '+91 77001 98765', community: 1 },
  { id: 'p-004', label: '+91 99876 XXXXX', type: 'Phone', name: 'Phone #4', riskScore: 60, phone: '+91 99876 54321', community: 2 },
  { id: 'p-005', label: '+91 70123 XXXXX', type: 'Phone', name: 'Phone #5', riskScore: 55, phone: '+91 70123 45678', community: 0 },
  { id: 'p-006', label: '+91 81234 XXXXX', type: 'Phone', name: 'Phone #6', riskScore: 50, phone: '+91 81234 56789', community: 1 },
  { id: 'p-007', label: '+91 62345 XXXXX', type: 'Phone', name: 'Phone #7', riskScore: 45, phone: '+91 62345 67890', community: 2 },
  { id: 'p-008', label: '+91 93456 XXXXX', type: 'Phone', name: 'Phone #8', riskScore: 40, phone: '+91 93456 78901', community: 0 },

  // ──────────── VEHICLES (3) ────────────
  { id: 'v-001', label: 'MH-12-XX-1234', type: 'Vehicle', name: 'Black Fortuner', riskScore: 70, vehicleNumber: 'MH-12-XX-1234', vehicleType: 'Toyota Fortuner (Black)', community: 0 },
  { id: 'v-002', label: 'DL-01-YY-5678', type: 'Vehicle', name: 'White Innova', riskScore: 55, vehicleNumber: 'DL-01-YY-5678', vehicleType: 'Toyota Innova (White)', community: 1 },
  { id: 'v-003', label: 'KA-03-ZZ-9012', type: 'Vehicle', name: 'Grey Scorpio', riskScore: 45, vehicleNumber: 'KA-03-ZZ-9012', vehicleType: 'Mahindra Scorpio (Grey)', community: 2 },

  // ──────────── LOCATIONS (2) ────────────
  { id: 'l-001', label: 'Warehouse, Navi Mumbai', type: 'Location', name: 'Warehouse Complex', riskScore: 85, locationName: 'Industrial Warehouse, MIDC Taloja, Navi Mumbai', coordinates: { lat: 19.0644, lng: 73.1175 }, community: 0 },
  { id: 'l-002', label: 'Farmhouse, Lonavala', type: 'Location', name: 'Private Farmhouse', riskScore: 60, locationName: 'Farm Plot No. 47, Tungarli, Lonavala', coordinates: { lat: 18.7546, lng: 73.4062 }, community: 1 },
];

const edges: NetworkEdge[] = [
  // ──────────── KINGPIN CONNECTIONS (4 edges only) ────────────
  { id: 'e-001', source: 's-001', target: 's-002', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 10, timestamp: '2026-07-15T14:30:00Z' },
  { id: 'e-002', source: 's-001', target: 's-003', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 10, timestamp: '2026-07-15T14:30:00Z' },
  { id: 'e-003', source: 's-001', target: 's-002', type: 'CALLED', label: 'CALLED', weight: 8, timestamp: '2026-08-20T23:15:00Z', duration: 47 },
  { id: 'e-004', source: 's-001', target: 's-003', type: 'CALLED', label: 'CALLED', weight: 7, timestamp: '2026-08-22T02:30:00Z', duration: 32 },

  // ──────────── MULE RING — circular TRANSFERRED_MONEY ────────────
  { id: 'e-005', source: 's-006', target: 's-007', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-10T10:00:00Z', amount: 500000, currency: 'INR' },
  { id: 'e-006', source: 's-007', target: 's-008', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-11T11:30:00Z', amount: 480000, currency: 'INR' },
  { id: 'e-007', source: 's-008', target: 's-009', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-12T09:45:00Z', amount: 450000, currency: 'INR' },
  { id: 'e-008', source: 's-009', target: 's-010', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-13T14:20:00Z', amount: 420000, currency: 'INR' },
  { id: 'e-009', source: 's-010', target: 's-006', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-14T16:00:00Z', amount: 800000, currency: 'INR' },

  // ──────────── BROKER → MULE links ────────────
  { id: 'e-010', source: 's-002', target: 's-006', type: 'CALLED', label: 'CALLED', weight: 6, timestamp: '2026-08-09T21:00:00Z', duration: 120 },
  { id: 'e-011', source: 's-002', target: 's-007', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-09T21:30:00Z', duration: 85 },
  { id: 'e-012', source: 's-002', target: 's-008', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-10T08:00:00Z', duration: 60 },
  { id: 'e-013', source: 's-003', target: 's-009', type: 'CALLED', label: 'CALLED', weight: 6, timestamp: '2026-08-11T19:00:00Z', duration: 95 },
  { id: 'e-014', source: 's-003', target: 's-010', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-12T20:45:00Z', duration: 70 },

  // ──────────── BROKER → OPERATIVE links (Arjun's wing) ────────────
  { id: 'e-015', source: 's-002', target: 's-011', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-05T10:00:00Z', duration: 45 },
  { id: 'e-016', source: 's-002', target: 's-012', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-06T11:15:00Z', duration: 38 },
  { id: 'e-017', source: 's-002', target: 's-013', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-07T13:30:00Z', duration: 55 },
  { id: 'e-018', source: 's-002', target: 's-014', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-08T15:00:00Z', duration: 72 },
  { id: 'e-019', source: 's-002', target: 's-015', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-15T09:00:00Z', duration: 28 },
  { id: 'e-020', source: 's-002', target: 's-016', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-16T10:30:00Z', duration: 42 },
  { id: 'e-021', source: 's-002', target: 's-017', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-17T12:00:00Z', duration: 35 },

  // ──────────── BROKER → OPERATIVE links (Priya's wing) ────────────
  { id: 'e-022', source: 's-003', target: 's-018', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-05T14:00:00Z', duration: 65 },
  { id: 'e-023', source: 's-003', target: 's-019', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-06T16:00:00Z', duration: 80 },
  { id: 'e-024', source: 's-003', target: 's-020', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-07T18:30:00Z', duration: 40 },
  { id: 'e-025', source: 's-003', target: 's-021', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-08T20:00:00Z', duration: 30 },
  { id: 'e-026', source: 's-003', target: 's-022', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-09T22:00:00Z', duration: 50 },
  { id: 'e-027', source: 's-003', target: 's-023', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-15T11:00:00Z', duration: 25 },
  { id: 'e-028', source: 's-003', target: 's-024', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-08-16T13:30:00Z', duration: 20 },
  { id: 'e-029', source: 's-003', target: 's-025', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-08-17T14:00:00Z', duration: 18 },

  // ──────────── CO_ACCUSED relationships ────────────
  { id: 'e-030', source: 's-004', target: 's-002', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 8, timestamp: '2026-07-20T00:00:00Z' },
  { id: 'e-031', source: 's-004', target: 's-005', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 6, timestamp: '2026-07-20T00:00:00Z' },
  { id: 'e-032', source: 's-011', target: 's-012', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 4, timestamp: '2026-07-25T00:00:00Z' },
  { id: 'e-033', source: 's-018', target: 's-019', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 5, timestamp: '2026-07-28T00:00:00Z' },
  { id: 'e-034', source: 's-006', target: 's-007', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 3, timestamp: '2026-08-01T00:00:00Z' },
  { id: 'e-035', source: 's-008', target: 's-009', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 3, timestamp: '2026-08-01T00:00:00Z' },
  { id: 'e-036', source: 's-014', target: 's-016', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 3, timestamp: '2026-08-03T00:00:00Z' },
  { id: 'e-037', source: 's-022', target: 's-023', type: 'CO_ACCUSED', label: 'CO_ACCUSED', weight: 3, timestamp: '2026-08-05T00:00:00Z' },

  // ──────────── FINANCIAL TRANSFERS (non-ring) ────────────
  { id: 'e-038', source: 's-002', target: 'b-001', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 8, timestamp: '2026-08-01T09:00:00Z', amount: 2500000, currency: 'INR' },
  { id: 'e-039', source: 'b-001', target: 'b-002', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 9, timestamp: '2026-08-01T09:30:00Z', amount: 2000000, currency: 'INR' },
  { id: 'e-040', source: 'b-002', target: 'b-004', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 7, timestamp: '2026-08-02T10:00:00Z', amount: 1500000, currency: 'INR' },
  { id: 'e-041', source: 'b-004', target: 'b-005', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 6, timestamp: '2026-08-02T11:00:00Z', amount: 750000, currency: 'INR' },
  { id: 'e-042', source: 'b-005', target: 'b-006', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 6, timestamp: '2026-08-03T14:00:00Z', amount: 600000, currency: 'INR' },
  { id: 'e-043', source: 's-003', target: 'b-003', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 8, timestamp: '2026-08-04T09:00:00Z', amount: 1800000, currency: 'INR' },
  { id: 'e-044', source: 'b-003', target: 'b-007', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 7, timestamp: '2026-08-04T10:00:00Z', amount: 1200000, currency: 'INR' },
  { id: 'e-045', source: 'b-007', target: 'b-009', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 5, timestamp: '2026-08-05T11:00:00Z', amount: 900000, currency: 'INR' },
  { id: 'e-046', source: 's-014', target: 'b-008', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 4, timestamp: '2026-08-18T09:00:00Z', amount: 350000, currency: 'INR' },
  { id: 'e-047', source: 's-019', target: 'b-009', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 5, timestamp: '2026-08-19T10:00:00Z', amount: 550000, currency: 'INR' },
  { id: 'e-048', source: 'b-008', target: 'b-010', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 4, timestamp: '2026-08-20T11:00:00Z', amount: 280000, currency: 'INR' },
  { id: 'e-049', source: 's-011', target: 'b-010', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 4, timestamp: '2026-08-21T12:00:00Z', amount: 400000, currency: 'INR' },

  // ──────────── REGISTERED_TO (Bank accounts) ────────────
  { id: 'e-050', source: 's-001', target: 'b-001', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-15T00:00:00Z' },
  { id: 'e-051', source: 's-002', target: 'b-002', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-20T00:00:00Z' },
  { id: 'e-052', source: 's-003', target: 'b-003', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-02-01T00:00:00Z' },
  { id: 'e-053', source: 's-006', target: 'b-004', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-02-10T00:00:00Z' },
  { id: 'e-054', source: 's-007', target: 'b-005', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-02-15T00:00:00Z' },
  { id: 'e-055', source: 's-008', target: 'b-006', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-02-20T00:00:00Z' },
  { id: 'e-056', source: 's-009', target: 'b-007', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-03-01T00:00:00Z' },
  { id: 'e-057', source: 's-014', target: 'b-008', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-03-05T00:00:00Z' },
  { id: 'e-058', source: 's-019', target: 'b-009', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-03-10T00:00:00Z' },
  { id: 'e-059', source: 's-011', target: 'b-010', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-03-15T00:00:00Z' },

  // ──────────── REGISTERED_TO (Phones) ────────────
  { id: 'e-060', source: 's-001', target: 'p-001', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-10T00:00:00Z' },
  { id: 'e-061', source: 's-002', target: 'p-002', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-12T00:00:00Z' },
  { id: 'e-062', source: 's-003', target: 'p-003', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-14T00:00:00Z' },
  { id: 'e-063', source: 's-006', target: 'p-004', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-16T00:00:00Z' },
  { id: 'e-064', source: 's-014', target: 'p-005', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-18T00:00:00Z' },
  { id: 'e-065', source: 's-018', target: 'p-006', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-20T00:00:00Z' },
  { id: 'e-066', source: 's-008', target: 'p-007', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-22T00:00:00Z' },
  { id: 'e-067', source: 's-004', target: 'p-008', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 10, timestamp: '2026-01-24T00:00:00Z' },

  // ──────────── REGISTERED_TO (Vehicles) ────────────
  { id: 'e-068', source: 's-002', target: 'v-001', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 8, timestamp: '2026-03-20T00:00:00Z' },
  { id: 'e-069', source: 's-003', target: 'v-002', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 8, timestamp: '2026-04-01T00:00:00Z' },
  { id: 'e-070', source: 's-006', target: 'v-003', type: 'REGISTERED_TO', label: 'REGISTERED_TO', weight: 8, timestamp: '2026-04-10T00:00:00Z' },

  // ──────────── PHONE CALLS between phones ────────────
  { id: 'e-071', source: 'p-001', target: 'p-002', type: 'CALLED', label: 'CALLED', weight: 7, timestamp: '2026-08-20T23:15:00Z', duration: 47 },
  { id: 'e-072', source: 'p-001', target: 'p-003', type: 'CALLED', label: 'CALLED', weight: 6, timestamp: '2026-08-22T02:30:00Z', duration: 32 },
  { id: 'e-073', source: 'p-002', target: 'p-004', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-25T18:00:00Z', duration: 95 },
  { id: 'e-074', source: 'p-002', target: 'p-005', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-26T09:30:00Z', duration: 60 },
  { id: 'e-075', source: 'p-003', target: 'p-006', type: 'CALLED', label: 'CALLED', weight: 5, timestamp: '2026-08-27T14:00:00Z', duration: 78 },
  { id: 'e-076', source: 'p-004', target: 'p-007', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-28T22:45:00Z', duration: 42 },
  { id: 'e-077', source: 'p-005', target: 'p-008', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-29T07:00:00Z', duration: 28 },
  { id: 'e-078', source: 'p-006', target: 'p-003', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-09-01T11:00:00Z', duration: 55 },
  { id: 'e-079', source: 'p-007', target: 'p-004', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-09-02T16:30:00Z', duration: 35 },

  // ──────────── SEEN_AT (Locations) ────────────
  { id: 'e-080', source: 's-002', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 7, timestamp: '2026-08-15T03:00:00Z' },
  { id: 'e-081', source: 's-004', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 6, timestamp: '2026-08-15T03:15:00Z' },
  { id: 'e-082', source: 's-011', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 5, timestamp: '2026-08-15T03:30:00Z' },
  { id: 'e-083', source: 's-014', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 5, timestamp: '2026-08-16T02:00:00Z' },
  { id: 'e-084', source: 's-003', target: 'l-002', type: 'SEEN_AT', label: 'SEEN_AT', weight: 7, timestamp: '2026-08-18T10:00:00Z' },
  { id: 'e-085', source: 's-018', target: 'l-002', type: 'SEEN_AT', label: 'SEEN_AT', weight: 5, timestamp: '2026-08-18T10:30:00Z' },
  { id: 'e-086', source: 's-019', target: 'l-002', type: 'SEEN_AT', label: 'SEEN_AT', weight: 5, timestamp: '2026-08-18T11:00:00Z' },
  { id: 'e-087', source: 's-022', target: 'l-002', type: 'SEEN_AT', label: 'SEEN_AT', weight: 4, timestamp: '2026-08-19T09:00:00Z' },
  { id: 'e-088', source: 's-006', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 4, timestamp: '2026-08-20T01:00:00Z' },
  { id: 'e-089', source: 's-010', target: 'l-002', type: 'SEEN_AT', label: 'SEEN_AT', weight: 3, timestamp: '2026-08-21T22:00:00Z' },

  // ──────────── INTRA-OPERATIVE calls and relationships ────────────
  { id: 'e-090', source: 's-011', target: 's-014', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-22T10:00:00Z', duration: 65 },
  { id: 'e-091', source: 's-012', target: 's-013', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-23T11:30:00Z', duration: 40 },
  { id: 'e-092', source: 's-015', target: 's-016', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-08-24T14:00:00Z', duration: 22 },
  { id: 'e-093', source: 's-018', target: 's-022', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-08-25T16:00:00Z', duration: 50 },
  { id: 'e-094', source: 's-019', target: 's-020', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-26T18:30:00Z', duration: 35 },
  { id: 'e-095', source: 's-021', target: 's-023', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-08-27T20:00:00Z', duration: 28 },
  { id: 'e-096', source: 's-024', target: 's-025', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-08-28T09:00:00Z', duration: 18 },
  { id: 'e-097', source: 's-005', target: 's-011', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-29T12:00:00Z', duration: 45 },
  { id: 'e-098', source: 's-005', target: 's-013', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-08-30T14:00:00Z', duration: 38 },

  // ──────────── Additional financial transfers ────────────
  { id: 'e-099', source: 's-016', target: 'b-008', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 3, timestamp: '2026-09-01T10:00:00Z', amount: 220000, currency: 'INR' },
  { id: 'e-100', source: 's-020', target: 'b-007', type: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY', weight: 3, timestamp: '2026-09-02T11:00:00Z', amount: 180000, currency: 'INR' },
  { id: 'e-101', source: 's-017', target: 's-015', type: 'CALLED', label: 'CALLED', weight: 2, timestamp: '2026-09-03T08:00:00Z', duration: 15 },
  { id: 'e-102', source: 's-010', target: 's-009', type: 'CALLED', label: 'CALLED', weight: 4, timestamp: '2026-09-04T19:00:00Z', duration: 88 },
  { id: 'e-103', source: 's-006', target: 's-008', type: 'CALLED', label: 'CALLED', weight: 3, timestamp: '2026-09-05T21:30:00Z', duration: 55 },
  { id: 'e-104', source: 's-004', target: 'l-001', type: 'SEEN_AT', label: 'SEEN_AT', weight: 5, timestamp: '2026-07-10T04:00:00Z' },
];

export const networkData: NetworkData = { nodes, edges };
