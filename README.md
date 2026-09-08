# Operation ShadowLink 🔍 // AI-Powered Criminal Network Analysis System

> **Smart India Hackathon 2026** | **Problem Statement ID:** SIH26189  
> **Domain:** Law Enforcement, Cyber Forensics & National Security Intelligence  
> **Alignment:** National Crime Records Bureau (NCRB) & Indian Cybercrime Coordination Centre (I4C)

---

## 1. Executive Summary

**Operation ShadowLink** is an intelligence dashboard and graph analytics platform built for Indian law enforcement agencies. Modern transnational and inter-state crime syndicates exploit layered communication channels, burner handsets (IMEI hopping), and mule bank accounts to evade traditional relational queries.

ShadowLink ingests unstructured FIR records, Call Detail Records (CDR), and banking transaction logs to construct a dynamic, multi-modal knowledge graph. It automatically surfaces structural bottlenecks (kingpins), flags money-laundering loops (mule rings), and delivers explainable evidentiary trails compliant with the **Bharatiya Sakshya Adhiniyam, 2023 (BSA)**.

---

## 2. Key Capabilities & Persona Views

ShadowLink adapts its operational surface through a unified **Role-Based Persona Engine**:

* **Field Officer / Investigating Officer (IO) View:**
  * Action-first tactical intelligence.
  * Instant access to active burner numbers, last known locations, and vehicle registrations.
  * One-click print-ready suspect arrest sheets.
* **Cyber Intelligence Analyst View (Core Graph Engine):**
  * Interactive canvas with Cytoscape.js rendering complex entity relations.
  * Algorithmic identification of high betweenness centrality nodes (Kingpin detection).
  * Cycle detection algorithms isolating circular fund routing across shell entities.
  * Dijkstra-based pathfinder tracing the shortest link chain between any two targets.
* **Senior Police Leadership / NCRB Strategic View:**
  * High-level syndicate telemetry and interstate distribution heatmaps.
  * Aggregate financial interdiction volume and asset recovery metrics.
  * Strategic decision support for cross-jurisdiction task forces.

### Interactive UI & Presentation Features

* **Cinematic Video Hero Landing:** Background globe telemetry with a single-click smooth scroll into the tactical Cytoscape workspace (`Launch Interactive Canvas`).
* **Live Intel Flyout Drawer:** Top-right slide-out drawer rendering simulated, real-time tactical feeds from I4C, 1930 Cyber Fraud Helpline, IMEI-hopping tracking, and inter-state lookout alerts.
* **Sticky Navigation & Return to Top:** Persistent tactical navigation bar for seamless page jumping and a floating corner back-to-top trigger.
* **Full Mobile & Tablet Responsiveness:** Collapsible analyst control sheet, horizontal telemetry ribbons, and responsive Cytoscape touch controls without altering the desktop experience.

---

## 3. System Architecture

```
+-------------------------------------------------------------+
|                   Heterogeneous Ingestion                   |
|            (FIR Narratives, CDR Logs, Bank Txns)            |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                    Data Extraction & NLP                    |
|           (Entity-Relation Extraction, RegEx/NER)           |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                  Graph Computation Engine                   |
|           (Betweenness, Brandes BFS, DFS Cycles)            |
+------------------------------+------------------------------+
                               |
        +----------------------+----------------------+
        |                                             |
        v                                             v
+-----------------------------+ +-----------------------------+
|     Next.js Presentation    | |    Evidentiary Reporting    |
| - Interactive Graph Canvas  | | - Section 63 BSA Compliance |
| - Forensic Ledger & Registry| | - SHA-256 Hash Verifier     |
| - Multi-Persona Dashboards  | | - Automated Intel Dossiers  |
+-----------------------------+ +-----------------------------+
```

### Tech Stack
* **Frontend Framework:** Next.js (App Router), TypeScript, Tailwind CSS
* **Graph Visualization:** Cytoscape.js, Lucide React
* **Data Processing & Analytics:** Custom pure TypeScript graph algorithms (Brandes betweenness centrality, DFS cycle detection, label propagation clustering)
* **Design System:** High-contrast cybersecurity dark terminal theme

---

## 4. Repository Structure

```text
shadow-link/
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with global navigation
│   │   ├── page.tsx               # Main Interactive Network Graph Canvas
│   │   ├── records/               # Suspect Registry & Case Dossier Table
│   │   ├── analytics/             # Financial Forensics & Mule Ring Analysis
│   │   ├── evidence/              # FIR Ingestion & Live NLP Entity Parser
│   │   └── globals.css            # Tactical cyber theme variables
│   ├── components/
│   │   ├── Navbar.tsx             # System status, classification, persona selector
│   │   ├── Header.tsx             # Case overview & aggregate telemetry cards
│   │   ├── ControlPanel.tsx       # Search, filter chips, algorithmic triggers
│   │   ├── NetworkGraph.tsx       # Cytoscape.js canvas and layout engine
│   │   ├── IntelDrawer.tsx        # Slide-out suspect profile & case dossier
│   │   ├── DossierModal.tsx       # Fullscreen evidentiary profile view
│   │   ├── FieldOfficerDashboard.tsx # Tactical view for field constabulary/IOs
│   │   └── ExecutiveDashboard.tsx    # Strategic view for NCRB leadership
│   ├── context/
│   │   └── PersonaContext.tsx     # Role-based state management
│   └── lib/
│       ├── types.ts               # Data interfaces (Nodes, Edges, Enums)
│       ├── mockData.ts            # Synthetic syndicate ground-truth data
│       └── graphAnalysis.ts       # Network centrality & cycle detection logic
├── public/                        # Static assets & icons
├── package.json                   # Dependencies & build scripts
└── README.md
```

## 5. Development Server & Setup Guide

Follow these steps to run the Operation ShadowLink dashboard locally on your machine.

### Prerequisites
* **Node.js**: `v18.17.0` or higher ([Download Node.js](https://nodejs.org/))
* **Package Manager**: `npm` (included with Node.js)
* **Git**: Installed on your system

---

### Step-by-Step Launch Instructions

#### 1. Clone & Enter the Repository
```bash
git clone [https://github.com/sarthak-s2007/Operation-ShadowLink-SIH-2026-Prototype.git](https://github.com/sarthak-s2007/Operation-ShadowLink-SIH-2026-Prototype.git)
cd Operation-ShadowLink-SIH-2026-Prototype
```

#### 2. Verify Static Assets (Background Video)
The interactive hero section uses a looped globe visualization:
```text
public/hero-bg.mp4
```
> **Note on Media Assets:** `hero-bg.mp4` is already committed and bundled directly within the `public/` directory. No external CDN configuration or extra video downloads are required after cloning.

#### 3. Install Dependencies
```bash
npm install
```

#### 4. Run the Development Server
```bash
npm run dev
```

Once the terminal outputs:
```text
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Network:      http://<local-ip>:3000
- Environments: .env

✓ Ready in 1200ms
```
Open your browser and navigate to:
👉 **`http://localhost:3000`**

---

### Running via Antigravity IDE

If you are developing inside the **Antigravity** environment:

1. **Launch Antigravity**: Open the application from your desktop launcher.
2. **Open Workspace**: Go to `File` → `Open Folder...` and select the project directory.
3. **Start Server**:
   * Open the built-in terminal (`Ctrl + ~`) and run `npm run dev`, or
   * Prompt the assistant directly: *"Start the development server."*
4. Open **`http://localhost:3000`** in your browser.

---

### Production Verification & Quality Audit Commands

Run these commands before demonstrations to ensure zero runtime or build errors:

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the hot-reloading development server on port `3000`. |
| `npx tsc --noEmit` | Strict TypeScript compiler check; verifies type safety with zero runtime code emit. |
| `npm run build` | Tests production compilation, verifies route generation, and checks for hydration errors. |
| `npm run start` | Runs the compiled production build locally for offline, lag-free evaluations. |
| `npm run lint` | Runs ESLint to check for code standard violations. |
